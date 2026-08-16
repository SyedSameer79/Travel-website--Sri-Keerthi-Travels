import React, { useEffect, useState } from 'react';
import { PlusCircle, Edit, Trash2, Compass, Star, MapPin, Clock } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { TourFormModal } from '@/components/admin/TourFormModal';
import { tourService } from '@/services/tourService';
import { TourPackage } from '@/types';
import { formatCurrency } from '@/utils/formatters';

export const AdminToursPage: React.FC = () => {
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchTours = async () => {
    setIsLoading(true);
    try {
      const data = await tourService.getTourPackages(false);
      setTours(data);
    } catch (err) {
      console.error('Error fetching admin tours:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTours();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete tour package: "${title}"?`)) return;
    try {
      await tourService.deleteTour(id);
      fetchTours();
    } catch (err: any) {
      alert(err.message || 'Failed to delete tour package');
    }
  };

  const openCreateModal = () => {
    setSelectedTour(null);
    setIsModalOpen(true);
  };

  const openEditModal = (tour: TourPackage) => {
    setSelectedTour(tour);
    setIsModalOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SEO title="Manage Tour Packages | Sri Keerthi Travels Admin" />
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <AdminHeader
          title="Tour Packages Management"
          subtitle="Create, update itineraries, modify inclusions, and manage published pilgrim packages"
          actions={
            <button
              onClick={openCreateModal}
              className="inline-flex items-center space-x-2 bg-navy-950 hover:bg-navy-900 text-gold-400 font-bold px-4 py-2 rounded-xl text-xs shadow-md transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Tour Package</span>
            </button>
          }
        />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl">
          {isLoading ? (
            <LoadingSpinner message="Loading tour packages..." />
          ) : tours.length === 0 ? (
            <EmptyState
              icon={Compass}
              title="No Tour Packages Found"
              description="Create a curated tour package from Tirupati (Balaji Darshan, South India, Kerala)."
              actionText="Add Tour"
              onAction={openCreateModal}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tours.map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div className="relative h-48 bg-navy-950">
                    <img
                      src={t.cover_image || 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80'}
                      alt={t.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-navy-900/90 text-gold-400 px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{t.duration}</span>
                    </div>
                    <div className="absolute top-3 right-3 bg-white/95 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-slate-900 flex items-center gap-1 shadow">
                      <Star className="w-3 h-3 fill-gold-500 text-gold-500" />
                      <span>{t.rating}</span>
                    </div>
                    <div className="absolute bottom-2 left-3 text-white">
                      <span className="text-base font-black text-gold-400">
                        {formatCurrency(t.starting_price)}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-sm text-navy-950 line-clamp-1">{t.title}</h3>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                            t.is_active
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {t.is_active ? 'Active' : 'Draft'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">{t.travel_details}</p>
                      {t.destinations && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {t.destinations.slice(0, 2).map((d, i) => (
                            <span key={i} className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                              📍 {d}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => openEditModal(t)}
                        className="inline-flex items-center justify-center space-x-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit Tour</span>
                      </button>
                      <button
                        onClick={() => handleDelete(t.id, t.title)}
                        className="inline-flex items-center justify-center space-x-1 py-2 px-3 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      <TourFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        tour={selectedTour}
        onSaved={fetchTours}
      />
    </div>
  );
};
