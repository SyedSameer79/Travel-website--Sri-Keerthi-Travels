import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { Vehicle, VehicleType } from '@/types';
import { vehicleService } from '@/services/vehicleService';

interface VehicleFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle: Vehicle | null;
  onSaved: () => void;
}

export const VehicleFormModal: React.FC<VehicleFormModalProps> = ({
  isOpen,
  onClose,
  vehicle,
  onSaved,
}) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<VehicleType>('sedan');
  const [seating, setSeating] = useState<number>(4);
  const [luggage, setLuggage] = useState<number>(2);
  const [ac, setAc] = useState<boolean>(true);
  const [pricePerKm, setPricePerKm] = useState<number>(14);
  const [pricePerDay, setPricePerDay] = useState<number>(3000);
  const [rating, setRating] = useState<number>(4.9);
  const [isAvailable, setIsAvailable] = useState<boolean>(true);
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [termsText, setTermsText] = useState('');
  const [imagesText, setImagesText] = useState('');

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (vehicle) {
      setName(vehicle.name);
      setType(vehicle.type);
      setSeating(vehicle.seating);
      setLuggage(vehicle.luggage);
      setAc(vehicle.ac);
      setPricePerKm(vehicle.price_per_km);
      setPricePerDay(vehicle.price_per_day);
      setRating(vehicle.rating || 4.9);
      setIsAvailable(vehicle.is_available);
      setDescription(vehicle.description);
      setFeaturesText((vehicle.features || []).join('\n'));
      setTermsText((vehicle.terms || []).join('\n'));
      setImagesText((vehicle.images || []).join('\n'));
    } else {
      setName('');
      setType('sedan');
      setSeating(4);
      setLuggage(2);
      setAc(true);
      setPricePerKm(14);
      setPricePerDay(3000);
      setRating(4.9);
      setIsAvailable(true);
      setDescription('');
      setFeaturesText('AC with Climate Control\nComfortable Fabric Seats\nUSB Charging\nProfessional Driver');
      setTermsText('Minimum 250 km/day for outstation\nDriver bata extra\nTolls at actuals');
      setImagesText('https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80');
    }
    setError(null);
  }, [vehicle, isOpen]);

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
        type,
        seating: Number(seating),
        luggage: Number(luggage),
        ac,
        price_per_km: Number(pricePerKm),
        price_per_day: Number(pricePerDay),
        rating: Number(rating),
        is_available: isAvailable,
        description,
        features,
        terms,
        images,
      };

      if (vehicle?.id) {
        await vehicleService.updateVehicle(vehicle.id, payload);
      } else {
        await vehicleService.createVehicle(payload);
      }

      onSaved();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save vehicle');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={vehicle ? 'Edit Car / SUV Fleet' : 'Add New Vehicle to Fleet'}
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
              Vehicle Model Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
              placeholder="e.g. Toyota Innova Crysta"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Category / Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as VehicleType)}
              className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none"
            >
              <option value="sedan">Sedan (Dzire, Etios)</option>
              <option value="suv">MUV / SUV (Ertiga)</option>
              <option value="innova">Toyota Innova</option>
              <option value="crysta">Toyota Innova Crysta Luxury</option>
              <option value="premium">Premium / VIP (Fortuner)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Seating (Seats)
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={seating}
              onChange={(e) => setSeating(parseInt(e.target.value) || 4)}
              className="w-full bg-slate-50 text-slate-900 text-xs p-2.5 rounded-xl border border-slate-200"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Luggage (Bags)
            </label>
            <input
              type="number"
              min="0"
              max="10"
              value={luggage}
              onChange={(e) => setLuggage(parseInt(e.target.value) || 2)}
              className="w-full bg-slate-50 text-slate-900 text-xs p-2.5 rounded-xl border border-slate-200"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Per Km Rate (₹)
            </label>
            <input
              type="number"
              min="1"
              value={pricePerKm}
              onChange={(e) => setPricePerKm(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-50 text-slate-900 text-xs p-2.5 rounded-xl border border-slate-200 font-bold"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Daily Rate (₹)
            </label>
            <input
              type="number"
              min="100"
              value={pricePerDay}
              onChange={(e) => setPricePerDay(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-50 text-slate-900 text-xs p-2.5 rounded-xl border border-slate-200 font-bold text-gold-700"
              required
            />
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
            placeholder="Comfortable air-conditioned ride for Tirupati temple visits..."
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
              placeholder="https://..."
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
            <span>Air Conditioned (AC)</span>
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
                <span>Saving Vehicle...</span>
              </>
            ) : (
              <span>Save Vehicle</span>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
