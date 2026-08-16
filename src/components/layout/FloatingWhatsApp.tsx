import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useBusiness } from '@/contexts/BusinessContext';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const { settings } = useBusiness();

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMsg = encodeURIComponent(
      message.trim() || 'Hello Sri Keerthi Travels, I would like to inquire about car / tempo booking in Tirupati.'
    );
    window.open(`https://wa.me/91${settings.whatsapp_number}?text=${cleanMsg}`, '_blank');
    setIsOpen(false);
    setMessage('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-2xl shadow-3d border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-white">
                SKT
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">Sri Keerthi Travels</h4>
                <p className="text-[11px] text-emerald-100 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                  Typically replies in 5 minutes
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-slate-50 space-y-3 text-xs">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-200 text-slate-800 leading-relaxed">
              👋 Namaste! Welcome to Sri Keerthi Travels Tirupati. How can Somu & our team assist your journey today?
            </div>
          </div>

          {/* Chat Form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your travel inquiry..."
              className="flex-1 bg-slate-100 text-slate-900 text-xs px-3 py-2.5 rounded-xl border border-transparent focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-500 text-white p-2.5 rounded-xl transition-colors shadow-sm"
              title="Send to WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-3d hover:scale-105 transition-all duration-200 focus:outline-none"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-300 border-2 border-white"></span>
        </span>
        <MessageCircle className="w-7 h-7" />
      </button>
    </div>
  );
};
