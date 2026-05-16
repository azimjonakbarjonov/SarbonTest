import { Translations } from '@/i18n';

interface Props {
  t: Translations;
  message?: string;
  onRetry: () => void;
}

export default function ErrorState({ t, message, onRetry }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-gray-200">
      <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-gray-700 mb-1">{t.error}</h3>
      {message && <p className="text-sm text-gray-400 mb-4">{message}</p>}
      <button
        onClick={onRetry}
        className="mt-2 px-6 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
      >
        {t.retry}
      </button>
    </div>
  );
}
