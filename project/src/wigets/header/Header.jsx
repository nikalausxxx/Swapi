import { Link } from 'react-router-dom'
import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.sw_header}>
      <div className={styles.sw_logo}>STAR WARS</div>
      <nav className="sw-nav">
        <Link to="/" className="sw-link">Home</Link>
        <Link to="/characters" className="sw-link">Characters</Link>
        <Link to="/planets" className="sw-link">Planets</Link>
        <Link to="/ships" className="sw-link">Starships</Link>
      </nav>
    </header>
  )
}

export default Header