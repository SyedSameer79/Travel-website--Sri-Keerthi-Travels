import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { TempoTraveller, TempoSeating } from '@/types';
import { tempoService } from '@/services/tempoService';

interface TempoFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  tempo: TempoTraveller | null;
  onSaved: () => void;
}

export const TempoFormModal: React.FC<TempoFormModalProps> = ({
  isOpen,
  onClose,
  tempo,
  onSaved,
}) => {
  const [name, setName] = useState('');
  const [seating, setSeating] = useState<TempoSeating>(12);
  const [luggage, setLuggage] = useState<number>(8);
  const [ac, setAc] = useState<boolean>(true);
  const [driverIncluded, setDriverIncluded] = useState<boolean>(true);
  const [pricePerDay, setPricePerDay] = useState<number>(6500);
  const [rating, setRating] = useState<number>(4.9);
  const [isAvailable, setIsAvailable] = useState<boolean>(true);
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [termsText, setTermsText] = useState('');
  const [imagesText, setImagesText] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (tempo) {
      setName(tempo.name);
      setSeating(tempo.seating);
      setLuggage(tempo.luggage);
      setAc(tempo.ac);
      setDriverIncluded(tempo.driver_included);
      setPricePerDay(tempo.price_per_day);
      setRating(tempo.rating || 4.9);
      setIsAvailable(tempo.is_available);
      setDescription(tempo.description);
      setFeaturesText((tempo.features || []).join('\n'));
      setTermsText((tempo.terms || []).join('\n'));
      setImagesText((tempo.images || []).join('\n'));
    } else {
      setName('');
      setSeating(12);
      setLuggage(8);
      setAc(true);
      setDriverIncluded(true);
      setPricePerDay(6500);
      setRating(4.9);
      setIsAvailable(true);
      setDescription('');
      setFeaturesText('1x1 Maharaja Pushback Seats\nHigh-Roof AC Cabin\nLED Smart TV\nIndividual USB Charging');
      setTermsText('Minimum 300 km/day outstation\nDriver bata ₹500/day\nTolls extra at actuals');
      setImagesText('https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80');
    }
    setError(null);
  }, [tempo, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);

    const features = featuresText.split('\n').map((s) => s.trim()).filter(Boolean);
    const terms = termsText.split('\n').map((s) => s.trim()).filter(Boolean);
    const images = imagesText.split('\n').map((s) => s.trim()).filter(Boolean);

    try {
      const payload = {
        name,
        seating: Number(seating) as TempoSeating,
        luggage: Number(luggage),
        ac,
        driver_included: driverIncluded,
        price_per_day: Number(pricePerDay),
        rating: Number(rating),
        is_available: isAvailable,
        description,
        features,
        terms,
        images,
      };

      if (tempo?.id) {
        await tempoService.updateTempo(tempo.id, payload);
      } else {
        await tempoService.createTempo(payload);
      }

      onSaved();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save tempo traveller');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={tempo ? 'Edit Tempo Traveller' : 'Add New Tempo Traveller'}
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Tempo Model / Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
              placeholder="e.g. 17-Seater Deluxe Pushback Tempo"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Seating Capacity
            </label>
            <select
              value={seating}
              onChange={(e) => setSeating(parseInt(e.target.value) as TempoSeating)}
              className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
            >
              <option value="12">12-Seater Maharaja Recliner</option>
              <option value="17">17-Seater Deluxe Pushback</option>
              <option value="20">20-Seater Executive Force</option>
              <option value="26">26-Seater Force Urbania / Super-Deluxe</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Luggage Capacity
            </label>
            <input
              type="number"
              min="1"
              max="30"
              value={luggage}
              onChange={(e) => setLuggage(parseInt(e.target.value) || 8)}
              className="w-full bg-slate-50 text-slate-900 text-xs p-2.5 rounded-xl border border-slate-200"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Daily Rental Rate (₹)
            </label>
            <input
              type="number"
              min="500"
              value={pricePerDay}
              onChange={(e) => setPricePerDay(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-50 text-slate-900 text-xs p-2.5 rounded-xl border border-slate-200 font-bold text-gold-700"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Driver Included
            </label>
            <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold text-center mt-0.5">
              Yes (Certified Chauffeur)
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="w-full bg-slate-50 text-slate-900 text-sm p-3 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
            placeholder="Spacious luxury pushback tempo for large pilgrim families..."
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Features (One per line)
            </label>
            <textarea
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 text-slate-900 text-xs p-3 rounded-xl border border-slate-200 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Image URLs (One per line)
            </label>
            <textarea
              value={imagesText}
              onChange={(e) => setImagesText(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 text-slate-900 text-xs p-3 rounded-xl border border-slate-200 font-mono"
            />
          </div>
        </div>

        <div className="flex items-center space-x-6 pt-2">
          <label className="flex items-center space-x-2 text-xs font-semibold text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={ac}
              onChange={(e) => setAc(e.target.checked)}
              className="w-4 h-4 text-gold-600 rounded"
            />
            <span>Air Conditioned (Dual AC)</span>
          </label>

          <label className="flex items-center space-x-2 text-xs font-semibold text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={isAvailable}
              onChange={(e) => setIsAvailable(e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded"
            />
            <span>Available for Booking</span>
          </label>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center space-x-2 bg-navy-950 hover:bg-navy-900 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md disabled:opacity-50 transition-all"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                <span>Saving Tempo...</span>
              </>
            ) : (
              <span>Save Tempo</span>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
