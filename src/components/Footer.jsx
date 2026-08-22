import { NavLink } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__grid">
        <div>
          <div className="brand brand--footer">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M12 2 L12 22 M2 12 L22 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="brand__name">Firstaidhealth</span>
          </div>
          <p className="site-footer__tag">Training, kits and care you can book in minutes and trust in an emergency.</p>
        </div>

        <div>
          <h4 className="site-footer__heading">Sitemap</h4>
          <ul className="site-footer__links">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/payment">Book & pay</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </div>

        <div>
          <h4 className="site-footer__heading">Reach us</h4>
          <ul className="site-footer__links">
            <li><a href="tel:+2347048967352">07048967352</a></li>
            <li><a href="mailto:care@firstaidhealth@gmail.com">firstaidhealth@gmail.com</a></li>
            <li>12 Marina Road, Lagos</li>
          </ul>
        </div>

        <div>
          <h4 className="site-footer__heading">Hours</h4>
          <ul className="site-footer__links">
            <li>Mon–Sat, 8am–7pm</li>
            <li>Emergency line: 24/7</li>
          </ul>
        </div>
      </div>

      <div className="shell site-footer__bottom">
        <span>© {new Date().getFullYear()} Firstaidhealth. All rights reserved.</span>
        <span>Registered first aid & health training provider.</span>
      </div>
    </footer>
  )
}
