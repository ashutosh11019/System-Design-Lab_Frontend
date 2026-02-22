import { Link, useLocation } from 'react-router-dom'

function Navbar() {
    const location = useLocation()
    const isHome = location.pathname === '/'

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <span className="logo-icon">⚡</span>
                LLD Design Lab
            </Link>
            <div className="navbar-links">
                {isHome ? (
                    <Link to="/" className="active">Problems</Link>
                ) : (
                    <Link to="/">← Problems</Link>
                )}
            </div>
        </nav>
    )
}

export default Navbar
