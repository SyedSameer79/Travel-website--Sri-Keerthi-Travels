import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  Car, 
  Bus, 
  Compass, 
  MessageSquare, 
  Mail, 
  Settings, 
  LogOut, 
  ArrowLeft,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const { signOut } = useAuth();

  const links = [
    { name: 'Dashboard Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Bookings & Receipts', path: '/admin/bookings', icon: CalendarCheck },
    { name: 'Car Rentals Fleet', path: '/admin/vehicles', icon: Car },
    { name: 'Tempo Travellers', path: '/admin/tempo-travellers', icon: Bus },
    { name: 'Tour Packages', path: '/admin/tours', icon: Compass },
    { name: 'Feedback Moderation', path: '/admin/feedback', icon: MessageSquare },
    { name: 'Customer Enquiries', path: '/admin/enquiries', icon: Mail },
    { name: 'Business Settings', path: '/admin/settings', icon: Settings },
  ];

  const isActive = (path: string) => {
    if (path === '/admin' && location.pathname !== '/admin') return false;
    return location.pathname === path;
  };

  return (
    <aside className="w-64 bg-navy-950 text-slate-300 border-r border-navy-800 flex flex-col justify-between shrink-0 min-h-screen">
      <div>
        {/* Brand */}
        <div className="p-6 border-b border-navy-800">
          <Link to="/" className="flex items-center space-x-2 text-white">
            <div className="w-8 h-8 rounded-lg bg-gold-500 text-navy-950 flex items-center justify-center font-bold text-sm">
              SKT
            </div>
            <div>
              <h2 className="font-bold text-sm leading-none text-white">SRI KEERTHI</h2>
              <span className="text-[10px] text-gold-400 uppercase font-semibold tracking-wider">
                Admin Console
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1.5">
          {links.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-gold-500 text-navy-950 shadow-md font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-navy-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom User Actions */}
      <div className="p-4 border-t border-navy-800 space-y-2">
        <Link
          to="/"
          className="flex items-center space-x-2 text-slate-400 hover:text-white text-xs px-3 py-2 rounded-lg hover:bg-navy-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Main Website</span>
        </Link>
        <button
          onClick={() => signOut()}
          className="w-full flex items-center space-x-2 text-red-400 hover:text-red-300 text-xs px-3 py-2 rounded-lg hover:bg-red-950/30 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Admin Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
