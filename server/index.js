/**
 * Minimal payment-verification server for Firstaidhealth.
 *
 * Why this exists: the browser callback from Flutterwave's inline checkout
 * tells you a payment "succeeded", but that message comes from the client and
 * can be spoofed. Before you mark a booking as paid, always re-check the
 * transaction directly with Flutterwave's servers using your SECRET key.
 * The secret key must never appear in frontend code — it only lives here.
 *
 * Setup:
 *   cd server
 *   npm install express cors dotenv node-fetch
 *   echo "FLW_SECRET_KEY=FLWSECK_TEST-xxxxxxxx" > .env
 *   node index.js
 *
 * In production, put this behind HTTPS and point the frontend's
 * fetch('/api/verify-payment') at this server's real URL (or proxy it
 * through the same domain via your hosting config).
 */

import express from 'express'
import cors from 'cors'
import 'dotenv/config'

const app = express()
app.use(cors())
app.use(express.json())

const FLW_SECRET_KEY = process.env.FLW_SECRET_KEY
const PORT = process.env.PORT || 4000

app.post('/api/verify-payment', async (req, res) => {
  const { transaction_id, tx_ref, expected_amount } = req.body

  if (!transaction_id || !tx_ref || !expected_amount) {
    return res.status(400).json({ verified: false, reason: 'Missing fields' })
  }

  if (!FLW_SECRET_KEY) {
    console.error('FLW_SECRET_KEY is not set — cannot verify payments.')
    return res.status(500).json({ verified: false, reason: 'Server not configured' })
  }

  try {
    const flwRes = await fetch(
      `https://api.flutterwave.com/v3/transactions/${transaction_id}/verify`,
      { headers: { Authorization: `Bearer ${FLW_SECRET_KEY}` } }
    )
    const flwData = await flwRes.json()

    const tx = flwData?.data
    const isValid =
      flwData.status === 'success' &&
      tx?.status === 'successful' &&
      tx?.tx_ref === tx_ref &&
      tx?.currency === 'NGN' &&
      tx?.amount >= Number(expected_amount)

    if (!isValid) {
      return res.status(200).json({ verified: false })
    }

    // TODO: persist the booking as paid in your database here, keyed on tx_ref,
    // and trigger the confirmation email / SMS.

    return res.status(200).json({ verified: true, reference: tx_ref })
  } catch (err) {
    console.error('Verification error:', err)
    return res.status(500).json({ verified: false, reason: 'Verification request failed' })
  }
})

app.get('/api/health', (_req, res) => res.json({ ok: true }))

app.listen(PORT, () => {
  console.log(`Payment verification server running on http://localhost:${PORT}`)
})
