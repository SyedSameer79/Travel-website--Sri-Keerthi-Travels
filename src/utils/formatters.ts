// ========================================================
// SRI KEERTHI TOURS & TRAVELS — FORMATTERS & UTILITIES
// ========================================================

import { BookingStatus, PaymentMethod, PaymentStatus, ServiceType } from '@/types';

/**
 * Format Indian Rupee currency (e.g. ₹12,999)
 */
export const formatCurrency = (amount: number | null | undefined): string => {
  if (amount === null || amount === undefined || isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format Date to DD/MM/YYYY in Indian Timezone (Asia/Kolkata)
 */
export const formatDate = (dateInput: string | Date | null | undefined): string => {
  if (!dateInput) return '—';
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    }).format(d);
  } catch {
    return String(dateInput);
  }
};

/**
 * Format Date and Time in Indian Timezone
 */
export const formatDateTime = (dateInput: string | Date | null | undefined): string => {
  if (!dateInput) return '—';
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(d);
  } catch {
    return String(dateInput);
  }
};

/**
 * Format Indian Mobile Phone Number (+91 93986 10066)
 */
export const formatPhone = (phone: string | null | undefined): string => {
  if (!phone) return '—';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
};

/**
 * Booking Status badge configurations
 */
export const getBookingStatusBadge = (status: BookingStatus) => {
  switch (status) {
    case 'pending':
      return {
        label: 'Pending Confirmation',
        color: 'bg-amber-100 text-amber-800 border-amber-300',
        dot: 'bg-amber-500',
      };
    case 'confirmed':
      return {
        label: 'Confirmed',
        color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        dot: 'bg-emerald-500',
      };
    case 'completed':
      return {
        label: 'Completed',
        color: 'bg-blue-100 text-blue-800 border-blue-300',
        dot: 'bg-blue-500',
      };
    case 'cancelled':
      return {
        label: 'Cancelled',
        color: 'bg-red-100 text-red-800 border-red-300',
        dot: 'bg-red-500',
      };
    default:
      return {
        label: status,
        color: 'bg-slate-100 text-slate-800 border-slate-300',
        dot: 'bg-slate-500',
      };
  }
};

/**
 * Payment Status badge configurations
 */
export const getPaymentStatusBadge = (status: PaymentStatus) => {
  switch (status) {
    case 'pending_offline_payment':
      return {
        label: 'Pending Payment',
        color: 'bg-orange-100 text-orange-800 border-orange-300',
        dot: 'bg-orange-500',
      };
    case 'receipt_submitted':
      return {
        label: 'Receipt Submitted (Under Review)',
        color: 'bg-purple-100 text-purple-800 border-purple-300',
        dot: 'bg-purple-500',
      };
    case 'verified':
      return {
        label: 'Verified & Paid',
        color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        dot: 'bg-emerald-500',
      };
    case 'pay_at_office':
      return {
        label: 'Pay at Office',
        color: 'bg-cyan-100 text-cyan-800 border-cyan-300',
        dot: 'bg-cyan-500',
      };
    case 'pay_to_driver':
      return {
        label: 'Pay to Chauffeur',
        color: 'bg-indigo-100 text-indigo-800 border-indigo-300',
        dot: 'bg-indigo-500',
      };
    default:
      return {
        label: status,
        color: 'bg-slate-100 text-slate-800 border-slate-300',
        dot: 'bg-slate-500',
      };
  }
};

/**
 * Human readable Payment Method
 */
export const getPaymentMethodLabel = (method: PaymentMethod): string => {
  switch (method) {
    case 'pay_at_office':
      return 'Pay at Tirupati Office';
    case 'bank_transfer':
      return 'Bank Transfer (NEFT / IMPS)';
    case 'upi_payment':
      return 'UPI / QR Payment (PhonePe, GPay, Paytm)';
    case 'pay_to_driver':
      return 'Pay Cash to Driver on Arrival';
    default:
      return method;
  }
};

/**
 * Service Type Label
 */
export const getServiceTypeLabel = (service: ServiceType): string => {
  switch (service) {
    case 'car_rental':
      return 'Car Rental (Chauffeur Driven)';
    case 'tempo_traveller':
      return 'Luxury Tempo Traveller';
    case 'tour_package':
      return 'Curated Tour Package';
    default:
      return service;
  }
};
