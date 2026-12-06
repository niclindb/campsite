import { Link } from 'react-router-dom'
import logo from '../assets/images/logo.webp?w=320&imagetools'
import { site } from '../content/site'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <Link to="/#home" className="logo-link" aria-label={`${site.name} home`}>
          <img src={logo} alt={site.name} width="160" loading="lazy" />
        </Link>
        <div>
          <p>Forest campsites between Marquette and Negaunee, Michigan</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/book">Book</Link>
          <Link to="/info">FAQ</Link>
          <Link to="/#contact">Contact</Link>
          <a href={site.hipcampUrl} target="_blank" rel="noopener">Hipcamp</a>
        </nav>
      </div>
      <p className="copyright">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span className="sep" aria-hidden="true">·</span>
        <Link to="/privacy">Privacy</Link>
        <span className="sep" aria-hidden="true">·</span>
        <Link to="/terms">Terms</Link>
        <span className="sep credit-sep" aria-hidden="true">·</span>
        <span className="credit">
          Website by <a href="https://niclindb.github.io" target="_blank" rel="noopener">Lindberg Dev</a>
        </span>
      </p>
    </footer>
  )
}

export default Footer
