import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Copy, CheckCircle, ExternalLink, QrCode } from 'lucide-react';
import { useBusiness } from '@/contexts/BusinessContext';

export const FeedbackQRCode: React.FC = () => {
  const { settings } = useBusiness();
  const [copied, setCopied] = React.useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const feedbackUrl =
    settings.feedback_url ||
    (typeof window !== 'undefined'
      ? `${window.location.origin}/feedback`
      : 'https://srikeerthitravels.com/feedback');

  const handleCopy = () => {
    navigator.clipboard.writeText(feedbackUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!qrRef.current) return;
    const svg = qrRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = 1000;
      canvas.height = 1000;
      if (ctx) {
        // Draw white background
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw decorative banner
        ctx.fillStyle = '#060D19';
        ctx.fillRect(0, 0, canvas.width, 140);
        
        ctx.fillStyle = '#D4AF37';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SRI KEERTHI TOURS & TRAVELS', canvas.width / 2, 70);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '22px sans-serif';
        ctx.fillText('Customer Feedback & Review Portal (Tirupati)', canvas.width / 2, 110);

        // Draw QR code in center
        ctx.drawImage(img, 150, 180, 700, 700);

        // Draw bottom instruction
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('Scan with your phone camera to share your trip review', canvas.width / 2, 940);
      }

      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = 'Sri_Keerthi_Travels_Feedback_QR.png';
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };

    img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
  };

  return (
    <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white rounded-3xl p-6 sm:p-8 border border-navy-700 shadow-3d max-w-xl mx-auto text-center space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/30 text-gold-400 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
          <QrCode className="w-3.5 h-3.5" />
          <span>Vehicle Counter & Flyer QR</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Scan to Share Trip Experience
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
          Scan with any mobile camera or Google Lens to leave an authentic review of your Tirupati trip.
        </p>
      </div>

      {/* QR Code Container */}
      <div
        ref={qrRef}
        className="inline-block bg-white p-6 rounded-3xl shadow-premium border-4 border-gold-500/40"
      >
        <QRCodeSVG
          value={feedbackUrl}
          size={200}
          level="H"
          includeMargin
          bgColor="#FFFFFF"
          fgColor="#060D19"
        />
        <div className="mt-2 text-[11px] font-bold text-navy-950">
          Sri Keerthi Travels Feedback
        </div>
      </div>

      {/* URL Link display */}
      <div className="bg-navy-900/80 border border-navy-700 rounded-xl px-4 py-2.5 flex items-center justify-between text-xs max-w-md mx-auto">
        <span className="font-mono text-slate-300 truncate mr-2 select-all">
          {feedbackUrl}
        </span>
        <button
          onClick={handleCopy}
          className="text-gold-400 hover:text-gold-300 font-medium flex items-center gap-1 shrink-0"
        >
          {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          onClick={handleDownload}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 px-5 py-2.5 rounded-xl text-xs font-bold shadow-gold-glow transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Download Printable QR Image (PNG)</span>
        </button>

        <a
          href={feedbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 bg-navy-800 hover:bg-navy-700 text-slate-200 px-4 py-2.5 rounded-xl text-xs font-medium border border-navy-600 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-gold-400" />
          <span>Open Link</span>
        </a>
      </div>
    </div>
  );
};
