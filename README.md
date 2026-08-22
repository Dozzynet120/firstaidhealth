# Firstaidhealth

A 5-page marketing + booking site: **Home, About, Services, Payment (booking portal), Contact**.
Built with React + Vite + React Router, plain CSS (no framework), and a Flutterwave-powered
payment portal with a small Express backend for server-side verification.

## Pages

| Route        | Page                                                   |
|--------------|---------------------------------------------------------|
| `/`          | Home — hero, stats, emergency steps, services preview  |
| `/about`     | About — mission, timeline, team, accreditation          |
| `/services`  | Services — all bookable services with pricing           |
| `/payment`   | Payment portal — pick a service, pay via Flutterwave     |
| `/contact`   | Contact — form, hotline, address, FAQ                   |

## Design system

- **Color**: white / light-green family only (`--mist`, `--pale`, `--leaf`, `--pulse`, `--forest`
  in `src/index.css`) — no colors outside this palette anywhere in the app.
- **Type**: Fraunces (display), Inter (body), IBM Plex Mono (data/labels).
- **Nav**: a single hamburger control opens a full-screen menu at *every* breakpoint —
  desktop and mobile use the same pattern (`src/components/Navbar.jsx`).
- **Signature element**: a hand-drawn "pulse line" (EKG trace) in the hero and as a
  section divider (`src/components/PulseDivider.jsx`), respecting `prefers-reduced-motion`.

## Getting started (frontend)

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Payment portal setup (Flutterwave)

1. Create a Flutterwave account and grab your **Test** keys from the dashboard.
2. In `src/pages/Payment.jsx`, replace `FLW_PUBLIC_KEY` with your public key
   (or, better, load it from `import.meta.env.VITE_FLW_PUBLIC_KEY` and add a `.env` file —
   the public key is safe to ship to the browser, the secret key is not).
3. Start the verification server (required — never mark a booking paid on the
   client callback alone):

   ```bash
   cd server
   npm install
   echo "FLW_SECRET_KEY=FLWSECK_TEST-xxxxxxxx" > .env
   npm start          # http://localhost:4000
   ```

4. During local dev, proxy `/api/*` from Vite to the server (add to `vite.config.js`):

   ```js
   server: {
     proxy: { '/api': 'http://localhost:4000' }
   }
   ```

5. Switch to your **Live** keys only when you deploy, and only over HTTPS.

## Editing content

- Services & pricing: `src/pages/Services.jsx` (`SERVICES` array — also used by the payment page).
- Team & timeline: `src/pages/About.jsx`.
- Hotline / email / address: `src/components/Navbar.jsx`, `Footer.jsx`, and `Contact.jsx`.

## Deployment

The frontend is a static build (`npm run build` → `dist/`) — deploy it to Netlify, Vercel,
or any static host. The `server/` folder is a separate small Node service — deploy it
anywhere that can run Node (Render, Railway, a small VPS) and point the frontend's
`fetch('/api/verify-payment')` at its public URL, or reverse-proxy it under the same domain.

If you'd rather run the verification endpoint in PHP (also part of this stack), the same
logic applies: call `GET https://api.flutterwave.com/v3/transactions/{id}/verify` with your
secret key in the `Authorization` header, check `status`, `tx_ref`, `currency` and `amount`
before marking the booking paid.
