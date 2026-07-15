import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    return (
        <nav>
            <div className="container">

                <div className="logo">
                    <i className="fas fa-building-flag"></i> Johphem Associates
                </div>

                <button
                    className="hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                </button>

                <ul className={menuOpen ? 'open' : ''}>
                    <li><NavLink to="/"         onClick={() => setMenuOpen(false)}>Home</NavLink></li>
                    <li><NavLink to="/about"    onClick={() => setMenuOpen(false)}>About</NavLink></li>
                    <li><NavLink to="/services" onClick={() => setMenuOpen(false)}>Services</NavLink></li>
                    <li><NavLink to="/projects" onClick={() => setMenuOpen(false)}>Projects</NavLink></li>
                    <li><NavLink to="/team"     onClick={() => setMenuOpen(false)}>Team</NavLink></li>
                    <li><NavLink to="/health"   onClick={() => setMenuOpen(false)}>Health & Safety</NavLink></li>
                    <li><NavLink to="/careers"  onClick={() => setMenuOpen(false)}>Careers</NavLink></li>
                    <li><NavLink to="/contact"  onClick={() => setMenuOpen(false)}>Contact</NavLink></li>
                </ul>

            </div>
        </nav>
    );
}