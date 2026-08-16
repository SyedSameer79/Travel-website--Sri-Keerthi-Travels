import React from 'react';
import { Compass, Award, ShieldCheck, Heart, Users, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { useBusiness } from '@/contexts/BusinessContext';

export const AboutPage: React.FC = () => {
  const { settings } = useBusiness();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <SEO
        title="About Sri Keerthi Travels | 15+ Years of Tirupati Pilgrimage Service"
        description="Learn about Sri Keerthi Tours & Travels Tirupati led by Somu. Providing trusted car rentals, luxury tempo travellers, and memorable India pilgrimages."
      />

      {/* Hero Banner */}
      <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-14 border border-navy-800 shadow-premium relative overflow-hidden text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-gold-500/20 text-gold-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          <Compass className="w-3.5 h-3.5" />
          <span>Our Tirupati Legacy</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Devoted to Safe, Comfortable & Memorable Pilgrimages
        </h1>
        <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Founded and led by <strong>Somu</strong> in the spiritual heart of Tirupati, Sri Keerthi Tours & Travels has served over 25,000+ pilgrims and families across India with honesty and care.
        </p>
      </div>

      {/* Story & Mission Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
              Our Journey & Ethos
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              Not Just a Cab Service — Your Local Family in Tirupati
            </h2>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Planning a pilgrimage to Lord Venkateswara Balaji at Tirumala involves darshan queues, ghat road climbs, luggage coordination, and timing temple rituals. At Sri Keerthi Travels, we understand the emotional and spiritual importance of every journey.
          </p>

          <p className="text-sm text-slate-600 leading-relaxed">
            From our strategic office near the Central RTC Bus Stand in Tirupati, our dedicated fleet of Swift Dzire, Innova Crysta, and 12–26 Seater Tempo Travellers operates round the clock. Every chauffeur on our team is a seasoned hill-road driver who respects traditions and treats every passenger like family.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-2xl font-black text-gold-600">25,000+</span>
              <p className="text-xs text-slate-600 font-medium mt-1">Devotees Served Safely</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-2xl font-black text-gold-600">100%</span>
              <p className="text-xs text-slate-600 font-medium mt-1">Sanitized Fleet Guarantee</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="rounded-3xl overflow-hidden shadow-3d border border-slate-200 aspect-[4/3] bg-navy-950">
            <img
              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80"
              alt="Sri Keerthi Travels Fleet"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
            The Sri Keerthi Standard
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
            Our Pillars of Excellence
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-premium space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-gold-50 text-gold-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-lg text-navy-950">1. Seshachalam Hill Safety</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Driving on Tirumala first and second ghat roads requires certified skill. All our drivers follow speed limits and maintain pristine brakes and tires.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-premium space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-gold-50 text-gold-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-lg text-navy-950">2. Punctuality & Transparency</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              No sudden last-minute cancellations or hidden driver charges. Transparent offline billing with official UPI & direct receipt issuance.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-premium space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-gold-50 text-gold-600 flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-lg text-navy-950">3. Pilgrimage Guidance</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our local drivers assist senior citizens with battery cart access, tonsuring center directions, and Laddu Prasadam counters at Tirumala.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
