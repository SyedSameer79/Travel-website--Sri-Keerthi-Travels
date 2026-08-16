import React, { useEffect, useState } from 'react';
import { PlusCircle, Edit, Trash2, Car, RefreshCw, Star } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { VehicleFormModal } from '@/components/admin/VehicleFormModal';
import { vehicleService } from '@/services/vehicleService';
import { Vehicle } from '@/types';
import { formatCurrency } from '@/utils/formatters';

export const AdminVehiclesPage: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchVehicles = async () => {
    setIsLoading(true);
    try {
      const data = await vehicleService.getVehicles(false);
      setVehicles(data);
    } catch (err) {
      console.error('Error fetching admin vehicles:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete ${name} from the fleet?`)) return;
    try {
      await vehicleService.deleteVehicle(id);
      fetchVehicles();
    } catch (err: any) {
      alert(err.message || 'Failed to delete vehicle');
    }
  };

  const openCreateModal = () => {
    setSelectedVehicle(null);
    setIsModalOpen(true);
  };

  const openEditModal = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SEO title="Manage Cars & SUVs | Sri Keerthi Travels Admin" />
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <AdminHeader
          title="Car Rentals Fleet Management"
          subtitle="Add, edit, update pricing, or remove Sedans, SUVs, and Crysta from active inventory"
          actions={
            <button
              onClick={openCreateModal}
              className="inline-flex items-center space-x-2 bg-navy-950 hover:bg-navy-900 text-gold-400 font-bold px-4 py-2 rounded-xl text-xs shadow-md transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add New Vehicle</span>
            </button>
          }
        />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl">
          {isLoading ? (
            <LoadingSpinner message="Loading fleet inventory..." />
          ) : vehicles.length === 0 ? (
            <EmptyState
              icon={Car}
              title="No Vehicles in Inventory"
              description="Add your first car (Dzire, Innova, Crysta, Fortuner) to start accepting car bookings."
              actionText="Add Vehicle"
              onAction={openCreateModal}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.map((v) => (
                <div
                  key={v.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div className="relative h-44 bg-navy-950">
                    <img
                      src={v.images?.[0] || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'}
                      alt={v.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-navy-900/90 text-gold-400 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                      {v.type}
                    </div>
                    <div className="absolute top-3 right-3 bg-white/95 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-slate-900 flex items-center gap-1 shadow">
                      <Star className="w-3 h-3 fill-gold-500 text-gold-500" />
                      <span>{v.rating}</span>
                    </div>
                    <div className="absolute bottom-2 left-3 text-white">
                      <span className="text-sm font-black text-gold-400">
                        {formatCurrency(v.price_per_day)}/day
                      </span>
                      <span className="text-[10px] text-slate-300 ml-2">
                        ({formatCurrency(v.price_per_km)}/km)
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-base text-navy-950">{v.name}</h3>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                            v.is_available
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {v.is_available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">{v.description}</p>
                      <div className="text-[11px] text-slate-600 space-x-3 pt-1">
                        <span>👥 {v.seating} Seats</span>
                        <span>🧳 {v.luggage} Bags</span>
                        <span>❄️ {v.ac ? 'AC' : 'Non-AC'}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => openEditModal(v)}
                        className="inline-flex items-center justify-center space-x-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit Vehicle</span>
                      </button>
                      <button
                        onClick={() => handleDelete(v.id, v.name)}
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

      <VehicleFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        vehicle={selectedVehicle}
        onSaved={fetchVehicles}
      />
    </div>
  );
};
