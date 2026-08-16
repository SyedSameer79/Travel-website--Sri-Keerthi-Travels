import React from 'react';
import { VehicleType } from '@/types';

interface VehicleFilterProps {
  selectedType: string;
  onSelectType: (type: string) => void;
}

export const VehicleFilter: React.FC<VehicleFilterProps> = ({
  selectedType,
  onSelectType,
}) => {
  const filterOptions = [
    { id: 'all', label: 'All Fleet' },
    { id: 'sedan', label: 'Sedans (Dzire, Etios)' },
    { id: 'suv', label: 'MUVs (Ertiga)' },
    { id: 'innova', label: 'Toyota Innova' },
    { id: 'crysta', label: 'Innova Crysta Luxury' },
    { id: 'premium', label: 'Fortuner VIP' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 py-4">
      {filterOptions.map((opt) => {
        const isSelected = selectedType === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => onSelectType(opt.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              isSelected
                ? 'bg-navy-950 text-gold-400 shadow-md border border-navy-800'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
