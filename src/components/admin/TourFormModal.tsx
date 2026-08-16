import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { TourPackage } from '@/types';
import { tourService } from '@/services/tourService';

interface TourFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  tour: TourPackage | null;
  onSaved: () => void;
}

export const TourFormModal: React.FC<TourFormModalProps> = ({
  isOpen,
  onClose,
  tour,
  onSaved,
}) => {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [duration, setDuration] = useState('1 Day / Local');
  const [startingPrice, setStartingPrice] = useState<number>(2499);
  const [rating, setRating] = useState<number>(4.9);
  const [coverImage, setCoverImage] = useState('');
  const [destinationsText, setDestinationsText] = useState('');
  const [inclusionsText, setInclusionsText] = useState('');
  const [exclusionsText, setExclusionsText] = useState('');
  const [travelDetails, setTravelDetails] = useState('');
  const [isActive, setIsActive] = useState(true);

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (tour) {
      setTitle(tour.title);
      setSlug(tour.slug);
      setDuration(tour.duration);
      setStartingPrice(tour.starting_price);
      setRating(tour.rating || 4.9);
      setCoverImage(tour.cover_image);
      setDestinationsText((tour.destinations || []).join('\n'));
      setInclusionsText((tour.inclusions || []).join('\n'));
      setExclusionsText((tour.exclusions || []).join('\n'));
      setTravelDetails(tour.travel_details);
      setIsActive(tour.is_active);
    } else {
      setTitle('');
      setSlug('');
      setDuration('1 Day / Local');
      setStartingPrice(2499);
      setRating(4.9);
      setCoverImage('https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80');
      setDestinationsText('Tirumala Venkateswara Temple\nPadmavathi Temple Tiruchanur\nKapila Theertham');
      setInclusionsText('Sanitized AC Cab with Driver for 12 Hours\nPickup & Drop from Hotel\nFuel & Tolls included');
      setExclusionsText('Darshan Seva Tickets\nMeals & personal pujas');
      setTravelDetails('Pickup available anywhere in Tirupati. Traditional dress code required at Tirumala.');
      setIsActive(true);
    }
    setError(null);
  }, [tour, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);

    const destinations = destinationsText.split('\n').map((s) => s.trim()).filter(Boolean);
    const inclusions = inclusionsText.split('\n').map((s) => s.trim()).filter(Boolean);
    const exclusions = exclusionsText.split('\n').map((s) => s.trim()).filter(Boolean);

    try {
      const payload = {
        title,
        slug: slug.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        duration,
        starting_price: Number(startingPrice),
        rating: Number(rating),
        cover_image: coverImage,
        gallery: [coverImage],
        destinations,
        inclusions,
        exclusions,
        itinerary: tour?.itinerary || [],
        travel_details: travelDetails,
        is_active: isActive,
      };

      if (tour?.id) {
        await tourService.updateTour(tour.id, payload);
      } else {
        await tourService.createTour(payload);
      }

      onSaved();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to save tour package');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={tour ? 'Edit Tour Package' : 'Create New India Tour Package'}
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
              Tour Package Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!tour) {
                  setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''));
                }
              }}
              className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:bg-white focus:border-gold-500 focus:outline-none font-bold"
              placeholder="e.g. Tirupati & Tirumala Balaji Special Darshan Tour"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              URL Slug
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full bg-slate-50 text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono"
              placeholder="e.g. tirupati-balaji-darshan"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Duration
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200"
              placeholder="e.g. 3 Days / 2 Nights"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Starting Price (₹)
            </label>
            <input
              type="number"
              min="100"
              value={startingPrice}
              onChange={(e) => setStartingPrice(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-50 text-slate-900 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold text-gold-700"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Cover Image URL
          </label>
          <input
            type="url"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            className="w-full bg-slate-50 text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono"
            placeholder="https://images.unsplash.com/..."
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Destinations (1 per line)
            </label>
            <textarea
              value={destinationsText}
              onChange={(e) => setDestinationsText(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 text-slate-900 text-xs p-2 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Inclusions (1 per line)
            </label>
            <textarea
              value={inclusionsText}
              onChange={(e) => setInclusionsText(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 text-slate-900 text-xs p-2 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
              Exclusions (1 per line)
            </label>
            <textarea
              value={exclusionsText}
              onChange={(e) => setExclusionsText(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 text-slate-900 text-xs p-2 rounded-xl border border-slate-200"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Important Travel Guidelines & Notes
          </label>
          <textarea
            value={travelDetails}
            onChange={(e) => setTravelDetails(e.target.value)}
            rows={2}
            className="w-full bg-slate-50 text-slate-900 text-sm p-3 rounded-xl border border-slate-200"
            placeholder="Important guidelines regarding dress code, darshan timings..."
            required
          />
        </div>

        <div className="flex items-center space-x-2 pt-1">
          <input
            type="checkbox"
            id="active-tour"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="w-4 h-4 text-gold-600 rounded"
          />
          <label htmlFor="active-tour" className="text-xs text-slate-800 font-semibold cursor-pointer">
            Publish Tour Package (Visible on website)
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
                <span>Saving Tour Package...</span>
              </>
            ) : (
              <span>Save Tour</span>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
