import React, { useEffect, useState } from 'react';
import { PlusCircle, Edit, Trash2, Bus, Star } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { TempoFormModal } from '@/components/admin/TempoFormModal';
import { tempoService } from '@/services/tempoService';
import { TempoTraveller } from '@/types';
import { formatCurrency } from '@/utils/formatters';

export const AdminTempoPage: React.FC = () => {
  const [tempos, setTempos] = useState<TempoTraveller[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTempo, setSelectedTempo] = useState<TempoTraveller | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchTempos = async () => {
    setIsLoading(true);
    try {
      const data = await tempoService.getTempoTravellers(false);
      setTempos(data);
    } catch (err) {
      console.error('Error fetching admin tempos:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTempos();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;
    try {
      await tempoService.deleteTempo(id);
      fetchTempos();
    } catch (err: any) {
      alert(err.message || 'Failed to delete tempo');
    }
  };

  const openCreateModal = () => {
    setSelectedTempo(null);
    setIsModalOpen(true);
  };

  const openEditModal = (tempo: TempoTraveller) => {
    setSelectedTempo(tempo);
    setIsModalOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SEO title="Manage Tempo Travellers | Sri Keerthi Travels Admin" />
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <AdminHeader
          title="Tempo Travellers Fleet Management"
          subtitle="Manage 12, 17, 20, and 26-seater luxury pushback tempos, driver assignments, and day rates"
          actions={
            <button
              onClick={openCreateModal}
              className="inline-flex items-center space-x-2 bg-navy-950 hover:bg-navy-900 text-gold-400 font-bold px-4 py-2 rounded-xl text-xs shadow-md transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add New Tempo</span>
            </button>
          }
        />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl">
          {isLoading ? (
            <LoadingSpinner message="Loading tempo fleet..." />
          ) : tempos.length === 0 ? (
            <EmptyState
              icon={Bus}
              title="No Tempo Travellers in Inventory"
              description="Add a 12, 17, 20 or 26-seater tempo to start accepting group bookings."
              actionText="Add Tempo"
              onAction={openCreateModal}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tempos.map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div className="relative h-48 bg-navy-950">
                    <img
                      src={t.images?.[0] || 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80'}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-gold-500 text-navy-950 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shadow">
                      {t.seating} Seater Luxury
                    </div>
                    <div className="absolute top-3 right-3 bg-white/95 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-slate-900 flex items-center gap-1 shadow">
                      <Star className="w-3 h-3 fill-gold-500 text-gold-500" />
                      <span>{t.rating}</span>
                    </div>
                    <div className="absolute bottom-2 left-3 text-white">
                      <span className="text-base font-black text-gold-400">
                        {formatCurrency(t.price_per_day)}/day
                      </span>
                      <span className="text-xs text-slate-300 ml-2">Driver Included</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-base text-navy-950">{t.name}</h3>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                            t.is_available
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {t.is_available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">{t.description}</p>
                      <div className="text-[11px] text-slate-600 space-x-3 pt-1">
                        <span>👥 {t.seating} Pushback</span>
                        <span>🧳 {t.luggage} Bags</span>
                        <span>❄️ {t.ac ? 'Dual AC' : 'Non-AC'}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => openEditModal(t)}
                        className="inline-flex items-center justify-center space-x-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit Tempo</span>
                      </button>
                      <button
                        onClick={() => handleDelete(t.id, t.name)}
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

      <TempoFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        tempo={selectedTempo}
        onSaved={fetchTempos}
      />
    </div>
  );
};
