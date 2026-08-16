import React from 'react';

interface TempoFilterProps {
  selectedSeating: string;
  onSelectSeating: (seating: string) => void;
}

export const TempoFilter: React.FC<TempoFilterProps> = ({
  selectedSeating,
  onSelectSeating,
}) => {
  const options = [
    { id: 'all', label: 'All Tempos' },
    { id: '12', label: '12-Seater Maharaja' },
    { id: '17', label: '17-Seater Deluxe' },
    { id: '20', label: '20-Seater Executive' },
    { id: '26', label: '26-Seater Urbania' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 py-4">
      {options.map((opt) => {
        const isSelected = selectedSeating === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => onSelectSeating(opt.id)}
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
