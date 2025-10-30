// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import logoFlasa from '../assets/logo flasa.png'; // Sesuaikan path jika logo flasa ada di assets
import './Navbar.css'; // Anda harus memindahkan CSS navbar ke file ini

function Navbar() {
  return (
    <header className="navbar-container">
      <nav className="navbar-menu">
        <div className="navbar-logo">
          <img src={logoFlasa} alt="Logo Kuliner Palembang" />
        </div>
        <ul className="nav-links">
          <li className="nav-item"><Link to="/">Beranda</Link></li> 
          <li className="nav-item"><Link to="/galeri">Sejarah</Link></li>
          <li className="nav-item"><Link to="/resep">Resep</Link></li> 
        </ul>
      </nav>
    </header>
  );
}
export default Navbar;