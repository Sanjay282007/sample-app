import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <ul className="nav-menu">
          <li>
            <NavLink to="/" end className="nav-link">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about" className="nav-link">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="nav-link">Contact</NavLink>
          </li>
        </ul>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Navbar;