import React, { useEffect, useState } from 'react';
import { Mail, Phone, Clock, CheckCircle2, MessageSquare, RefreshCw } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { enquiryService } from '@/services/enquiryService';
import { ContactEnquiry } from '@/types';
import { formatDate, formatPhone } from '@/utils/formatters';

export const AdminEnquiriesPage: React.FC = () => {
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchEnquiries = async () => {
    setIsLoading(true);
    try {
      const data = await enquiryService.getAllEnquiriesAdmin();
      setEnquiries(data);
    } catch (err) {
      console.error('Error fetching admin enquiries:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleUpdateStatus = async (
    id: string,
    status: 'pending' | 'contacted' | 'resolved'
  ) => {
    try {
      await enquiryService.updateEnquiryStatus(id, status);
      fetchEnquiries();
    } catch (err: any) {
      alert(err.message || 'Failed to update enquiry status');
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    if (statusFilter === 'all') return true;
    return e.status === statusFilter;
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SEO title="Customer Enquiries | Sri Keerthi Travels Admin" />
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <AdminHeader
          title="Customer Travel Inquiries"
          subtitle="Messages received via the contact page and public enquiry forms"
          actions={
            <button
              onClick={fetchEnquiries}
              className="inline-flex items-center space-x-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Inquiries</span>
            </button>
          }
        />

        <main className="p-6 sm:p-8 space-y-6 max-w-7xl">
          <div className="flex items-center gap-2">
            {[
              { id: 'all', label: 'All Inquiries' },
              { id: 'pending', label: 'Pending Response' },
              { id: 'contacted', label: 'Contacted Devotee' },
              { id: 'resolved', label: 'Resolved / Booked' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setStatusFilter(f.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  statusFilter === f.id
                    ? 'bg-navy-950 text-gold-400 shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {isLoading ? (
            <LoadingSpinner message="Fetching customer inquiries..." />
          ) : filteredEnquiries.length === 0 ? (
            <EmptyState
              icon={Mail}
              title="No Inquiries in this Queue"
              description="New messages from the contact form will appear here."
            />
          ) : (
            <div className="space-y-4">
              {filteredEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="text-base font-bold text-navy-950">{enq.subject}</h3>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                        <span>From: <strong>{enq.name}</strong></span>
                        <span>•</span>
                        <span>{formatDate(enq.created_at)}</span>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase ${
                        enq.status === 'resolved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : enq.status === 'contacted'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {enq.status}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl">
                    "{enq.message}"
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center space-x-4 text-xs">
                      <a
                        href={`tel:${enq.phone}`}
                        className="inline-flex items-center space-x-1.5 text-gold-700 hover:text-gold-800 font-bold bg-gold-50 px-3 py-1.5 rounded-xl border border-gold-200/50"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call {formatPhone(enq.phone)}</span>
                      </a>
                      <a
                        href={`mailto:${enq.email}`}
                        className="inline-flex items-center space-x-1.5 text-blue-600 hover:underline"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>{enq.email}</span>
                      </a>
                    </div>

                    <div className="flex items-center space-x-2">
                      {enq.status === 'pending' && (
                        <button
                          onClick={() => handleUpdateStatus(enq.id, 'contacted')}
                          className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded-xl text-xs font-bold transition-colors"
                        >
                          Mark Contacted
                        </button>
                      )}
                      {enq.status !== 'resolved' && (
                        <button
                          onClick={() => handleUpdateStatus(enq.id, 'resolved')}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
                        >
                          Mark Resolved
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
