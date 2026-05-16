'use client';

import { Translations } from '@/i18n';

export interface UIFilters {
  fromCity: string;
  toCity: string;
  truckType: string;
  weightMin: string;
  weightMax: string;
  withOffers: boolean;
  favorite: boolean;
}

interface Props {
  t: Translations;
  filters: UIFilters;
  search: string;
  onRemove: (key: keyof UIFilters | 'search') => void;
  onClearAll: () => void;
}

export default function ActiveFilters({ t, filters, search, onRemove, onClearAll }: Props) {
  const chips: { key: keyof UIFilters | 'search'; label: string }[] = [];

  if (search) chips.push({ key: 'search', label: `"${search}"` });
  if (filters.fromCity) chips.push({ key: 'fromCity', label: `${t.from}: ${filters.fromCity}` });
  if (filters.toCity) chips.push({ key: 'toCity', label: `${t.to}: ${filters.toCity}` });
  if (filters.truckType) chips.push({ key: 'truckType', label: filters.truckType });
  if (filters.weightMin || filters.weightMax) {
    const label = [filters.weightMin && `≥${filters.weightMin}t`, filters.weightMax && `≤${filters.weightMax}t`]
      .filter(Boolean).join(' ');
    chips.push({ key: 'weightMin', label });
  }
  if (filters.withOffers) chips.push({ key: 'withOffers', label: t.withOffers });
  if (filters.favorite) chips.push({ key: 'favorite', label: t.favorite });

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="animate-chip-in inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-sm px-3 py-1 rounded-xl"
        >
          {chip.label}
          <button
            onClick={() => onRemove(chip.key)}
            className="w-4 h-4 rounded-full bg-green-200 hover:bg-green-300 flex items-center justify-center transition-colors"
          >
            <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </span>
      ))}
      <button
        onClick={onClearAll}
        className="text-sm text-gray-400 hover:text-red-500 transition-colors underline underline-offset-2"
      >
        {t.clearAll}
      </button>
    </div>
  );
}
