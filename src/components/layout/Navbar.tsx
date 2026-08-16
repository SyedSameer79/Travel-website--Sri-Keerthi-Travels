import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Car, 
  Bus, 
  MapPin, 
  Info, 
  Phone, 
  QrCode, 
  User, 
  LogOut, 
  Shield, 
  Menu, 
  X,
  Compass
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useBusiness } from '@/contexts/BusinessContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const { settings } = useBusiness();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Car Rentals', path: '/vehicles', icon: Car },
    { name: 'Tempo Travellers', path: '/tempo-travellers', icon: Bus },
    { name: 'Tour Packages', path: '/tours', icon: Compass },
    { name: 'About Us', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: Phone },
    { name: 'Feedback & QR', path: '/feedback', icon: QrCode },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-navy-900/95 backdrop-blur-md border-b border-navy-800 shadow-premium">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 via-gold-500 to-amber-600 p-0.5 shadow-gold-glow flex items-center justify-center">
              <div className="w-full h-full bg-navy-950 rounded-[10px] flex items-center justify-center">
                <Compass className="w-6 h-6 text-gold-400 group-hover:rotate-45 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                <span>SRI KEERTHI</span>
                <span className="text-gold-400 font-extrabold text-sm tracking-wider uppercase bg-gold-400/10 px-2 py-0.5 rounded border border-gold-400/30">
                  TRAVELS
                </span>
              </div>
              <div className="text-xs text-slate-400 font-medium tracking-wide">
                Tirupati & India Tour Specialist
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-gold-500/15 text-gold-400 border border-gold-500/30 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-navy-800'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* User / Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center space-x-1.5 bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-600/50 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition-all shadow-sm"
              >
                <Shield className="w-4 h-4 text-purple-300" />
                <span>Admin Panel</span>
              </Link>
            )}

            {user ? (
              <div className="flex items-center space-x-2">
                <Link
                  to="/dashboard"
                  className="flex items-center space-x-2 bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-700 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  <User className="w-4 h-4 text-gold-400" />
                  <span>My Bookings</span>
                </Link>
                <button
                  onClick={() => signOut()}
                  title="Sign Out"
                  className="p-2 text-slate-400 hover:text-red-400 hover:bg-navy-800 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-lg text-sm font-bold shadow-md hover:shadow-gold-glow transition-all"
              >
                <User className="w-4 h-4" />
                <span>Login / Register</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-300 hover:text-white hover:bg-navy-800 rounded-lg focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-navy-950 border-b border-navy-800 px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium ${
                  active
                    ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                    : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{link.name}</span>
              </Link>
            );
          })}

          <div className="pt-4 border-t border-navy-800 space-y-2">
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-2 bg-purple-900/40 text-purple-300 px-4 py-3 rounded-lg text-sm font-semibold uppercase border border-purple-700/50"
              >
                <Shield className="w-4 h-4" />
                <span>Admin Operations</span>
              </Link>
            )}

            {user ? (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center space-x-2 bg-navy-800 text-slate-200 py-2.5 rounded-lg text-sm font-medium border border-navy-700"
                >
                  <User className="w-4 h-4 text-gold-400" />
                  <span>My Bookings</span>
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setIsOpen(false);
                  }}
                  className="flex items-center justify-center space-x-2 bg-red-950/40 text-red-300 py-2.5 rounded-lg text-sm font-medium border border-red-800/40"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-bold py-3 rounded-lg text-sm"
              >
                <User className="w-4 h-4" />
                <span>Login / Register</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
