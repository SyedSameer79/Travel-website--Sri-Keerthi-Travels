import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Instagram, 
  ShieldCheck, 
  CreditCard, 
  QrCode,
  ArrowRight
} from 'lucide-react';
import { useBusiness } from '@/contexts/BusinessContext';

export const Footer: React.FC = () => {
  const { settings } = useBusiness();

  return (
    <footer className="bg-navy-950 text-slate-400 border-t border-navy-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400 to-amber-600 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-navy-950 rounded-[6px] flex items-center justify-center">
                  <Compass className="w-5 h-5 text-gold-400" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                SRI KEERTHI <span className="text-gold-400">TRAVELS</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              {settings.tagline}. Providing premium car rentals, 12 to 26-seater luxury tempo travellers, and custom South India temple pilgrimage tours originating from Tirupati.
            </p>
            <div className="pt-2 flex items-center space-x-3">
              <div className="flex items-center space-x-2 text-xs bg-navy-900 border border-navy-800 px-3 py-1.5 rounded-full text-gold-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Govt. Verified Drivers</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links & Fleet */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-gold-400 pl-3">
              Fleets & Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/vehicles" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
                  <span>Sedans & MUVs (Dzire, Ertiga)</span>
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
                  <span>Toyota Innova Crysta Luxury</span>
                </Link>
              </li>
              <li>
                <Link to="/tempo-travellers" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
                  <span>12-Seater Maharaja Tempo</span>
                </Link>
              </li>
              <li>
                <Link to="/tempo-travellers" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
                  <span>17 & 26-Seater Force Urbania</span>
                </Link>
              </li>
              <li>
                <Link to="/tours" className="hover:text-gold-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
                  <span>Tirumala Balaji Darshan Package</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Offline Payment Information */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-gold-400 pl-3">
              Offline Payment Mode
            </h4>
            <div className="bg-navy-900 border border-navy-800 rounded-xl p-4 space-y-3 text-xs">
              <div className="flex items-center gap-2 text-gold-400 font-semibold">
                <CreditCard className="w-4 h-4" />
                <span>Zero Online Payment Gateway Fees</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Direct offline payments accepted via UPI, Bank Transfer (NEFT/IMPS), Pay at Tirupati Office, or Pay Cash to Driver on arrival.
              </p>
              <div className="pt-1">
                <span className="text-slate-400 block">Official UPI ID:</span>
                <span className="font-mono text-gold-400 font-semibold select-all">{settings.upi_id}</span>
              </div>
            </div>
            <Link
              to="/feedback"
              className="inline-flex items-center gap-2 text-xs text-gold-400 hover:underline pt-1"
            >
              <QrCode className="w-4 h-4" />
              <span>Scan Counter Feedback QR Code</span>
            </Link>
          </div>

          {/* Column 4: Contact & Address */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-gold-400 pl-3">
              Tirupati Head Office
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">{settings.office_address}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <div>
                  <a href={`tel:${settings.primary_phone}`} className="hover:text-white block text-slate-200">
                    +91 {settings.primary_phone} ({settings.contact_person})
                  </a>
                  <a href={`tel:${settings.secondary_phone}`} className="hover:text-white block text-slate-400 text-xs">
                    +91 {settings.secondary_phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white text-slate-300">
                  {settings.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="text-slate-300">{settings.working_hours}</span>
              </div>
              {settings.instagram_url && (
                <div className="pt-2">
                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-pink-400 hover:text-pink-300 transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Follow @srikeerthitravels</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-8 border-t border-navy-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Sri Keerthi Tours & Travels, Tirupati. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <Link to="/about" className="hover:text-gold-400">About Somu Travels</Link>
            <Link to="/contact" className="hover:text-gold-400">Tirupati Counter Contact</Link>
            <Link to="/feedback" className="hover:text-gold-400">Feedback & QR</Link>
            <Link to="/login" className="hover:text-gold-400">Customer / Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
