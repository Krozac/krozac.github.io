import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => (
    <header className="siteHeader">
        <h1 className="siteHeader_title">Théo Guénézan</h1>
        <p className="siteHeader_label">Développeur Full Stack</p>
        <nav className="navbar" aria-label="Navigation principale">
            <ul className="nav-links">
                <li><NavLink end to="/">Accueil</NavLink></li>
                <li><NavLink to="/work">Projets</NavLink></li>
                <li><NavLink to="/homelab">Homelab</NavLink></li>
                <li><NavLink to="/about">Réseaux</NavLink></li>
            </ul>
        </nav>
    </header>
);

export default Header;
