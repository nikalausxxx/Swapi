import './Footer.modules.css'

function Footer() {
  return (
    <footer className="sw-footer">
      <div className="sw-footer__line" />

      <p className="sw-footer__text">
        © {new Date().getFullYear()} STAR WARS
      </p>

      <p className="sw-footer__sub">
        Powered by the Force
      </p>
    </footer>
  )
}

export default Footer