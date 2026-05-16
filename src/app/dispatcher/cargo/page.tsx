'use client';

import { useCallback, useEffect, useState } from 'react';
import { Cargo, CargoFilters, Language } from '@/types/cargo';
import { fetchCargos } from '@/lib/api';
import { getTranslations } from '@/i18n';
import Header from '@/components/cargo/Header';
import FilterPanel from '@/components/cargo/FilterPanel';
import CargoTable from '@/components/cargo/CargoTable';
import Pagination from '@/components/cargo/Pagination';
import LoadingSkeleton from '@/components/cargo/LoadingSkeleton';
import ErrorState from '@/components/cargo/ErrorState';
import EmptyState from '@/components/cargo/EmptyState';
import BottomNav from '@/components/cargo/BottomNav';

export default function CargoPage() {
  const [lang, setLang] = useState<Language>('uz');
  const [cargos, setCargos] = useState<Cargo[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<CargoFilters>({
    page: 1,
    limit: 20,
    sort: 'created_at:desc',
    status: 'SEARCHING_ALL',
  });

  const t = getTranslations(lang);

  const loadCargos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCargos(filters);
      setCargos(data.data.items);
      setTotal(data.data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadCargos();
  }, [loadCargos]);

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLimitChange = (limit: number) => {
    setFilters((prev) => ({ ...prev, limit, page: 1 }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header t={t} lang={lang} onLangChange={setLang} />

      <main className="max-w-350 mx-auto px-3 sm:px-4 py-4 pb-24 lg:pb-6">
        {/* Desktop breadcrumb + search */}
        <div className="hidden lg:flex items-center justify-between mb-4">
          <div>
            <nav className="text-sm text-gray-400 mb-1">
              <span>{t.dashboard}</span>
              <span className="mx-2">/</span>
              <span className="text-gray-700 font-medium">{t.title}</span>
            </nav>
            <h1 className="text-2xl font-bold text-gray-800">{t.title}</h1>
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder={t.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
            />
            <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Mobile title */}
        <div className="lg:hidden mb-3">
          <h1 className="text-xl font-bold text-gray-800">{t.title}</h1>
          {!loading && (
            <p className="text-sm text-gray-400 mt-0.5">{total} ta yuk topildi</p>
          )}
        </div>

        <FilterPanel t={t} search={search} onSearchChange={setSearch} />

        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorState t={t} message={error} onRetry={loadCargos} />
        ) : cargos.length === 0 ? (
          <EmptyState t={t} />
        ) : (
          <>
            <CargoTable cargos={cargos} t={t} lang={lang} />
            <Pagination
              t={t}
              page={filters.page}
              limit={filters.limit}
              total={total}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
            />
          </>
        )}
      </main>

      {/* Mobile bottom navigation */}
      <BottomNav t={t} />
    </div>
  );
}
