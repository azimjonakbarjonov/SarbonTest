'use client';

import { useState } from 'react';
import { Translations } from '@/i18n';

interface Props {
  t: Translations;
  search: string;
  onSearchChange: (v: string) => void;
}

export default function FilterPanel({ t, search, onSearchChange }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-4">
      {/* Mobile: search + filter toggle */}
      <div className="flex gap-2 lg:hidden mb-2">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder={t.search}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
          />
          <svg className="absolute left-3 top-3 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            open
              ? 'bg-green-500 text-white border-green-500'
              : 'bg-white text-gray-600 border-gray-200'
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
          </svg>
          Filter
        </button>
      </div>

      {/* Mobile: collapsible panel */}
      {open && (
        <div className="lg:hidden bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-2">
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t.from}</label>
              <select className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="">{t.from}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t.to}</label>
              <select className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="">{t.to}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t.transport}</label>
              <select className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="">{t.selectTransport}</option>
                <option value="TENT">Tentli</option>
                <option value="REF">Ref</option>
                <option value="PLATFORM">Platforma</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t.weight}</label>
              <div className="flex gap-1">
                <input type="number" placeholder={t.min} className="w-1/2 border border-gray-200 rounded-xl px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
                <input type="number" placeholder={t.max} className="w-1/2 border border-gray-200 rounded-xl px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-green-500 focus:ring-green-400" />
              <span className="text-sm text-gray-600">{t.withOffers}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-green-500 focus:ring-green-400" />
              <span className="text-sm text-gray-600">{t.favorite}</span>
            </label>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-full py-2.5 bg-green-500 text-white rounded-xl text-sm font-semibold"
          >
            {t.search}
          </button>
        </div>
      )}

      {/* Desktop: full filter panel */}
      <div className="hidden lg:block bg-white rounded-xl border border-gray-200 p-4">
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">{t.from}</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
              <option value="">{t.from}</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">{t.to}</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
              <option value="">{t.to}</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">{t.transport}</label>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
              <option value="">{t.selectTransport}</option>
              <option value="TENT">Tentli</option>
              <option value="REF">Ref</option>
              <option value="PLATFORM">Platforma</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">{t.weight}</label>
            <div className="flex gap-2">
              <input type="number" placeholder={t.min} className="w-1/2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
              <input type="number" placeholder={t.max} className="w-1/2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">{t.date}</label>
            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2">
              <input type="date" className="text-sm text-gray-500 focus:outline-none" />
              <span className="text-gray-400">→</span>
              <input type="date" className="text-sm text-gray-500 focus:outline-none" />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer mt-4">
            <input type="checkbox" className="rounded text-green-500 focus:ring-green-400" />
            <span className="text-sm text-gray-600">{t.withOffers}</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer mt-4">
            <input type="checkbox" className="rounded text-green-500 focus:ring-green-400" />
            <span className="text-sm text-gray-600">{t.favorite}</span>
          </label>
          <div className="ml-auto mt-4">
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-green-400">
              <option>{t.sortNew}</option>
              <option>Narxi bo&apos;yicha</option>
              <option>Og&apos;irlik bo&apos;yicha</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
