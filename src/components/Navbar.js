/*
  File: Navbar.js
  Student: Nawriz Ibrahim
  StudentID: 301161181
  Date: 2025-09-25
  Description: Top navigation with links to each page.
*/
import { NavLink } from 'react-router-dom';
import Logo from './Logo';

// (nav): add Navbar with logo and routes
export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <Logo />
        {/* (pages): Home/Projects/Services/About/Contact basic content */}
        <nav>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/projects" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Projects</NavLink>
          <NavLink to="/services" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Services</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}
