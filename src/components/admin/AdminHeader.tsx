import React from 'react';
import { ShieldCheck, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  title,
  subtitle,
  actions,
}) => {
  const { profile } = useAuth();

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-5 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center space-x-4">
        {actions}
        <div className="flex items-center space-x-2 pl-4 border-l border-slate-200 text-xs">
          <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <User className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-slate-900 block leading-tight">
              {profile?.full_name || 'Admin User'}
            </span>
            <span className="text-[10px] text-purple-700 font-semibold uppercase flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              Verified Operator
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
