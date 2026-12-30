import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, UserRound, X, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useBusiness } from '@/contexts/BusinessContext';

const links = [
  ['Home', '/'],
  ['Car rentals', '/vehicles'],
  ['Tempo travellers', '/tempo-travellers'],
  ['Tours', '/tours'],
  ['About', '/about'],
  ['Contact', '/contact'],
];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const { settings } = useBusiness();
  return (
    <header
      className="skt-head"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <div className="wrap">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" width="45" alt="" />
          <span>
            Sri Keerthi<small>TRAVELS</small>
          </span>
        </Link>
        <nav className={open ? 'show' : ''}>
          {links.map(([name, url]) => (
            <NavLink key={url} to={url} onClick={() => setOpen(false)}>
              {name}
            </NavLink>
          ))}
          {isAdmin && <Link to="/admin">Admin</Link>}
        </nav>
        <div className="contact">
          <a href={'tel:+91' + settings.primary_phone} aria-label="Call Sri Keerthi Travels">
            <Phone size={17} />
            <span>+91 {settings.primary_phone}</span>
          </a>
          <Link
            to={user ? '/dashboard' : '/login'}
            aria-label={user ? 'My bookings' : 'Sign in'}
            onClick={() => setOpen(false)}
          >
            <UserRound size={19} />
          </Link>
          {user && (
            <button aria-label="Sign out" onClick={() => signOut()}>
              <LogOut size={18} />
            </button>
          )}
          <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
