'use client';

import { useState } from 'react';
import { Translations } from '@/i18n';
import { UIFilters } from './ActiveFilters';

interface Props {
  t: Translations;
  search: string;
  onSearchChange: (v: string) => void;
  filters: UIFilters;
  onFiltersChange: (f: UIFilters) => void;
}

export default function FilterPanel({ t, search, onSearchChange, filters, onFiltersChange }: Props) {
  const [open, setOpen] = useState(false);

  const set = (key: keyof UIFilters, value: string | boolean) =>
    onFiltersChange({ ...filters, [key]: value });

  const hasActive = Object.values(filters).some((v) => v !== '' && v !== false)
    || search.length > 0;

  return (
    <div className="mb-4">
      {/* Mobile: search bar + filter toggle */}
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
          {search && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className={`relative flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            open || hasActive
              ? 'bg-green-500 text-white border-green-500'
              : 'bg-white text-gray-600 border-gray-200'
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
          </svg>
          Filter
          {hasActive && !open && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
          )}
        </button>
      </div>

      {/* Mobile: collapsible panel */}
      {open && (
        <div className="lg:hidden bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-2">
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t.from}</label>
              <input
                type="text"
                placeholder={t.from}
                value={filters.fromCity}
                onChange={(e) => set('fromCity', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t.to}</label>
              <input
                type="text"
                placeholder={t.to}
                value={filters.toCity}
                onChange={(e) => set('toCity', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t.transport}</label>
              <select
                value={filters.truckType}
                onChange={(e) => set('truckType', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <option value="">{t.selectTransport}</option>
                <option value="Tentli">Tentli</option>
                <option value="Ref">Ref</option>
                <option value="Platforma">Platforma</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t.weight}</label>
              <div className="flex gap-1">
                <input
                  type="number"
                  placeholder={t.min}
                  value={filters.weightMin}
                  onChange={(e) => set('weightMin', e.target.value)}
                  className="w-1/2 border border-gray-200 rounded-xl px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <input
                  type="number"
                  placeholder={t.max}
                  value={filters.weightMax}
                  onChange={(e) => set('weightMax', e.target.value)}
                  className="w-1/2 border border-gray-200 rounded-xl px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.withOffers}
                onChange={(e) => set('withOffers', e.target.checked)}
                className="rounded text-green-500 focus:ring-green-400"
              />
              <span className="text-sm text-gray-600">{t.withOffers}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.favorite}
                onChange={(e) => set('favorite', e.target.checked)}
                className="rounded text-green-500 focus:ring-green-400"
              />
              <span className="text-sm text-gray-600">{t.favorite}</span>
            </label>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-full py-2.5 bg-green-500 text-white rounded-xl text-sm font-semibold active:scale-95 transition-transform"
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
            <input
              type="text"
              placeholder={t.from}
              value={filters.fromCity}
              onChange={(e) => set('fromCity', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">{t.to}</label>
            <input
              type="text"
              placeholder={t.to}
              value={filters.toCity}
              onChange={(e) => set('toCity', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">{t.transport}</label>
            <select
              value={filters.truckType}
              onChange={(e) => set('truckType', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="">{t.selectTransport}</option>
              <option value="Tentli">Tentli</option>
              <option value="Ref">Ref</option>
              <option value="Platforma">Platforma</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">{t.weight}</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder={t.min}
                value={filters.weightMin}
                onChange={(e) => set('weightMin', e.target.value)}
                className="w-1/2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                type="number"
                placeholder={t.max}
                value={filters.weightMax}
                onChange={(e) => set('weightMax', e.target.value)}
                className="w-1/2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.withOffers}
              onChange={(e) => set('withOffers', e.target.checked)}
              className="rounded text-green-500 focus:ring-green-400"
            />
            <span className="text-sm text-gray-600">{t.withOffers}</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.favorite}
              onChange={(e) => set('favorite', e.target.checked)}
              className="rounded text-green-500 focus:ring-green-400"
            />
            <span className="text-sm text-gray-600">{t.favorite}</span>
          </label>
        </div>
      </div>
    </div>
  );
}
