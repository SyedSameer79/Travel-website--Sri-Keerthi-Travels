import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CreditCard, Building, Smartphone, CheckCircle, Copy, ShieldAlert } from 'lucide-react';
import { useBusiness } from '@/contexts/BusinessContext';

interface OfflinePaymentInstructionsProps {
  amount?: number;
  referenceCode?: string;
}

export const OfflinePaymentInstructions: React.FC<OfflinePaymentInstructionsProps> = ({
  amount,
  referenceCode,
}) => {
  const { settings } = useBusiness();
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // UPI payment intent link format: upi://pay?pa=...&pn=...&am=...&tn=...
  const upiUrl = `upi://pay?pa=${encodeURIComponent(settings.upi_id)}&pn=${encodeURIComponent(
    settings.account_name
  )}${amount ? `&am=${amount}` : ''}${
    referenceCode ? `&tn=${encodeURIComponent(`Sri Keerthi Booking ${referenceCode}`)}` : ''
  }&cu=INR`;

  return (
    <div className="space-y-6">
      {/* Alert Header */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start space-x-3 text-amber-900 text-xs">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-bold">Important Offline Payment Notice:</span> Sri Keerthi Travels never asks for online card details or CVVs. All payments are handled directly via verified UPI, Bank Transfer, at our Tirupati counter, or cash to chauffeur.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Option 1: UPI Direct Transfer */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-navy-900 font-bold text-sm mb-2">
              <Smartphone className="w-4 h-4 text-emerald-600" />
              <span>Option A: Scan & Pay via UPI / PhonePe / GPay</span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Scan this QR code with any UPI app (Google Pay, PhonePe, Paytm, BHIM).
            </p>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
              <QRCodeSVG
                value={upiUrl}
                size={160}
                level="H"
                includeMargin
                bgColor="#FFFFFF"
                fgColor="#060D19"
              />
              <span className="text-[10px] text-slate-400 font-medium mt-2">
                Scan using any UPI App
              </span>
            </div>
          </div>

          <div className="pt-2">
            <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">UPI ID</span>
                <span className="font-mono font-bold text-navy-950 select-all">{settings.upi_id}</span>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(settings.upi_id, 'upi')}
                className="p-1.5 text-navy-700 hover:bg-slate-100 rounded-lg text-xs font-medium flex items-center gap-1"
              >
                {copiedField === 'upi' ? (
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copiedField === 'upi' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Option 2: Direct Bank Transfer (NEFT / IMPS) */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center space-x-2 text-navy-900 font-bold text-sm">
            <Building className="w-4 h-4 text-gold-600" />
            <span>Option B: Direct Bank Transfer (NEFT / IMPS)</span>
          </div>
          <p className="text-xs text-slate-500">
            Transfer directly to our official company account at State Bank of India:
          </p>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2.5 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Beneficiary Name</span>
              <span className="font-semibold text-slate-900">{settings.account_name}</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Account Number</span>
                <span className="font-mono font-bold text-slate-900 select-all">{settings.account_number}</span>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(settings.account_number, 'account')}
                className="text-navy-700 hover:bg-slate-100 p-1 rounded text-xs flex items-center gap-1"
              >
                {copiedField === 'account' ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">IFSC Code</span>
                <span className="font-mono font-bold text-slate-900 select-all">{settings.ifsc_code}</span>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(settings.ifsc_code, 'ifsc')}
                className="text-navy-700 hover:bg-slate-100 p-1 rounded text-xs flex items-center gap-1"
              >
                {copiedField === 'ifsc' ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Bank & Branch</span>
              <span className="font-medium text-slate-800">{settings.bank_name}, {settings.bank_branch}</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs space-y-1">
            <span className="font-bold text-navy-950 block">Option C & D:</span>
            <p className="text-slate-600">
              • <strong>Pay at Office</strong>: Visit our counter at Near RTC Bus Stand, Tirupati.<br />
              • <strong>Pay to Driver</strong>: Pay cash to your chauffeur upon vehicle pickup.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
