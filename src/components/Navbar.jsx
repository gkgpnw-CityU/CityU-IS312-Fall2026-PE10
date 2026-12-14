import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { profile } from '../data/profile.js';

const links = [
  { to: '/', label: 'About', end: true },
  { to: '/resume', label: 'Résumé' },
  { to: '/portfolio', label: 'Portfolio' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          {profile.name}
        </Link>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>

        <nav id="primary-nav" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <a className="btn btn-outline nav-cta" href={`mailto:${profile.email}`}>
          Get in touch
        </a>
      </div>
    </header>
  );
}
