'use client';

import { Translations } from '@/i18n';

interface Props {
  t: Translations;
  value: string;
  onChange: (sort: string) => void;
}

export default function SortChips({ t, value, onChange }: Props) {
  const options = [
    { value: 'created_at:desc', label: t.sortNewest },
    { value: 'created_at:asc',  label: t.sortOldest },
    { value: 'weight:desc',     label: t.sortHeaviest },
  ];

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
              active
                ? 'bg-green-500 text-white shadow-sm scale-[1.02]'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-600'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
