import React from 'react';
import { BookingStatus, PaymentStatus } from '@/types';
import { getBookingStatusBadge, getPaymentStatusBadge } from '@/utils/formatters';

export const BookingStatusBadge: React.FC<{ status: BookingStatus }> = ({ status }) => {
  const badge = getBookingStatusBadge(status);
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badge.color}`}>
      <span className={`w-2 h-2 rounded-full ${badge.dot}`}></span>
      <span>{badge.label}</span>
    </span>
  );
};

export const PaymentStatusBadge: React.FC<{ status: PaymentStatus }> = ({ status }) => {
  const badge = getPaymentStatusBadge(status);
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badge.color}`}>
      <span className={`w-2 h-2 rounded-full ${badge.dot}`}></span>
      <span>{badge.label}</span>
    </span>
  );
};
