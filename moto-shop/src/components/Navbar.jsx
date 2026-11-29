import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/motorcycles.js';
import { useStore } from '../context/Store.jsx';

export default function Navbar() {
  const { count, wish, user, logout } = useStore();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const submit = (e) => { e.preventDefault(); nav(`/shop${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`); setOpen(false); };
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>APEX<span>MOTO</span></Link>
        <form className="search" onSubmit={submit} role="search">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, brand, model or category" aria-label="Search motorcycles" />
          <button className="btn" aria-label="Search">Search</button>
        </form>
        <nav className={`links ${open ? 'open' : ''}`} aria-label="Main">
          <div className="dropdown">
            <NavLink to="/shop" onClick={() => setOpen(false)}>Categories ▾</NavLink>
            <div className="menu">
              {CATEGORIES.map((c) => <Link key={c.slug} to={`/shop?category=${c.slug}`} onClick={() => setOpen(false)}>{c.name}</Link>)}
            </div>
          </div>
          <NavLink to="/wishlist" onClick={() => setOpen(false)}>Wishlist <em>{wish.length}</em></NavLink>
          {user ? <button className="linkbtn" onClick={() => { logout(); setOpen(false); }}>Hi, {user.name.split(' ')[0]} · Log out</button>
                : <NavLink to="/login" onClick={() => setOpen(false)}>Account</NavLink>}
          <NavLink to="/cart" onClick={() => setOpen(false)}>Cart <em>{count}</em></NavLink>
        </nav>
        <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">☰</button>
      </div>
    </header>
  );
}
