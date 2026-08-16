import React from 'react';
import { Phone, Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import { useBusiness } from '@/contexts/BusinessContext';

export const TopBar: React.FC = () => {
  const { settings } = useBusiness();

  return (
    <div className="bg-navy-950 text-slate-300 text-xs py-2 border-b border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center gap-2">
        {/* Left items: Working hours and guarantee */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1.5">
            <Clock className="w-3.5 h-3.5 text-gold-400" />
            <span>24/7 Tirupati Travel Assistance</span>
          </div>
          <div className="hidden sm:flex items-center space-x-1.5 text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Govt. Regd. Chauffeurs & Fleets</span>
          </div>
        </div>

        {/* Right items: Direct phone lines & WhatsApp */}
        <div className="flex items-center space-x-4">
          <a
            href={`tel:${settings.primary_phone}`}
            className="flex items-center space-x-1 hover:text-gold-400 transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-gold-400" />
            <span>+91 {settings.primary_phone}</span>
          </a>
          <span className="text-navy-700 hidden md:inline">|</span>
          <a
            href={`tel:${settings.secondary_phone}`}
            className="hidden md:flex items-center space-x-1 hover:text-gold-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-gold-400" />
            <span>+91 {settings.secondary_phone}</span>
          </a>
          <span className="text-navy-700">|</span>
          <a
            href={`https://wa.me/91${settings.whatsapp_number}?text=Hello%20Sri%20Keerthi%20Travels,%20I%20want%20to%20enquire%20about%20travel%20booking.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp Quick Help</span>
          </a>
        </div>
      </div>
    </div>
  );
};
