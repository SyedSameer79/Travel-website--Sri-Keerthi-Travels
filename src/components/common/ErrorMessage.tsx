import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = 'Something went wrong',
  message,
  onRetry,
}) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-red-900 shadow-sm max-w-xl mx-auto my-6">
      <div className="flex items-start space-x-4">
        <div className="p-2 bg-red-100 rounded-xl text-red-600 shrink-0">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="flex-1 space-y-1">
          <h3 className="font-bold text-base text-red-900">{title}</h3>
          <p className="text-sm text-red-700 leading-relaxed">{message}</p>
          {onRetry && (
            <div className="pt-3">
              <button
                onClick={onRetry}
                className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Try Again</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
