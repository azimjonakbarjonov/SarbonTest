'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Cargo, CargoFilters, Language } from '@/types/cargo';
import { fetchCargos } from '@/lib/api';
import { getTranslations } from '@/i18n';
import { useDebounce } from '@/hooks/useDebounce';
import { UIFilters } from '@/components/cargo/ActiveFilters';

import Header from '@/components/cargo/Header';
import FilterPanel from '@/components/cargo/FilterPanel';
import CargoTable from '@/components/cargo/CargoTable';
import Pagination from '@/components/cargo/Pagination';
import LoadingSkeleton from '@/components/cargo/LoadingSkeleton';
import ErrorState from '@/components/cargo/ErrorState';
import EmptyState from '@/components/cargo/EmptyState';
import BottomNav from '@/components/cargo/BottomNav';
import ActiveFilters from '@/components/cargo/ActiveFilters';
import SortChips from '@/components/cargo/SortChips';
import BottomSheet from '@/components/ui/BottomSheet';
import CargoDetailSheet from '@/components/cargo/CargoDetailSheet';

const EMPTY_FILTERS: UIFilters = {
  fromCity: '', toCity: '', truckType: '',
  weightMin: '', weightMax: '', withOffers: false, favorite: false,
};

export default function CargoPage() {
  const [lang, setLang] = useState<Language>('uz');
  const [allCargos, setAllCargos] = useState<Cargo[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [uiFilters, setUiFilters] = useState<UIFilters>(EMPTY_FILTERS);
  const [sort, setSort] = useState('created_at:desc');
  const [selectedCargo, setSelectedCargo] = useState<Cargo | null>(null);

  const [apiFilters, setApiFilters] = useState<CargoFilters>({
    page: 1, limit: 20, sort: 'created_at:desc', status: 'SEARCHING_ALL',
  });

  const debouncedSearch = useDebounce(search, 400);
  const t = getTranslations(lang);

  // Fetch from API when apiFilters change
  const loadCargos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCargos(apiFilters);
      setAllCargos(data.data.items);
      setTotal(data.data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [apiFilters]);

  useEffect(() => { loadCargos(); }, [loadCargos]);

  // Sync sort into apiFilters
  useEffect(() => {
    setApiFilters((prev) => ({ ...prev, sort, page: 1 }));
  }, [sort]);

  // Client-side filter on loaded data
  const filteredCargos = useMemo(() => {
    let list = allCargos;

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter((c) =>
        c.contact_name.toLowerCase().includes(q) ||
        c.contact_phone.includes(q) ||
        c.route_points.some((p) =>
          p.city_code.toLowerCase().includes(q) ||
          p.city_name.toLowerCase().includes(q) ||
          p.country_code.toLowerCase().includes(q)
        ) ||
        (c.cargo_type?.name_uz?.toLowerCase().includes(q) ?? false) ||
        (c.cargo_type?.name_ru?.toLowerCase().includes(q) ?? false) ||
        (c.cargo_type?.name_en?.toLowerCase().includes(q) ?? false)
      );
    }

    if (uiFilters.fromCity) {
      const q = uiFilters.fromCity.toLowerCase();
      list = list.filter((c) =>
        c.route_points.some((p) => p.type === 'LOAD' && (
          p.city_code.toLowerCase().includes(q) || p.city_name.toLowerCase().includes(q)
        ))
      );
    }

    if (uiFilters.toCity) {
      const q = uiFilters.toCity.toLowerCase();
      list = list.filter((c) =>
        c.route_points.some((p) => p.type === 'UNLOAD' && (
          p.city_code.toLowerCase().includes(q) || p.city_name.toLowerCase().includes(q)
        ))
      );
    }

    if (uiFilters.truckType) {
      const q = uiFilters.truckType.toLowerCase();
      list = list.filter((c) =>
        (c.truck_type?.toLowerCase().includes(q) ?? false) ||
        (c.trailer_plate_type?.toLowerCase().includes(q) ?? false)
      );
    }

    if (uiFilters.weightMin) {
      list = list.filter((c) => (c.weight ?? 0) >= Number(uiFilters.weightMin));
    }
    if (uiFilters.weightMax) {
      list = list.filter((c) => (c.weight ?? 0) <= Number(uiFilters.weightMax));
    }
    if (uiFilters.favorite) {
      list = list.filter((c) => c.is_liked);
    }

    return list;
  }, [allCargos, debouncedSearch, uiFilters]);

  const handlePageChange = (page: number) => {
    setApiFilters((prev) => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLimitChange = (limit: number) => {
    setApiFilters((prev) => ({ ...prev, limit, page: 1 }));
  };

  const handleRemoveFilter = (key: keyof UIFilters | 'search') => {
    if (key === 'search') { setSearch(''); return; }
    if (key === 'weightMin' || key === 'weightMax') {
      setUiFilters((prev) => ({ ...prev, weightMin: '', weightMax: '' }));
      return;
    }
    const defaultVal = typeof uiFilters[key] === 'boolean' ? false : '';
    setUiFilters((prev) => ({ ...prev, [key]: defaultVal }));
  };

  const handleClearAll = () => {
    setSearch('');
    setUiFilters(EMPTY_FILTERS);
  };

  const hasAnyFilter = debouncedSearch.length > 0 ||
    Object.values(uiFilters).some((v) => v !== '' && v !== false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header t={t} lang={lang} onLangChange={setLang} />

      <main className="max-w-350 mx-auto px-3 sm:px-4 py-4 pb-24 lg:pb-6">
        {/* Desktop: breadcrumb + search */}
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
              className="pl-10 pr-8 py-2 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
            />
            <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Mobile: title + count */}
        <div className="lg:hidden mb-3">
          <h1 className="text-xl font-bold text-gray-800">{t.title}</h1>
          {!loading && (
            <p className="text-sm text-gray-400 mt-0.5">
              {filteredCargos.length} {t.found}
            </p>
          )}
        </div>

        <FilterPanel
          t={t}
          search={search}
          onSearchChange={setSearch}
          filters={uiFilters}
          onFiltersChange={setUiFilters}
        />

        {/* Sort chips + active filters */}
        <div className="mb-3 flex flex-col gap-2">
          <SortChips t={t} value={sort} onChange={setSort} />
          {hasAnyFilter && (
            <ActiveFilters
              t={t}
              filters={uiFilters}
              search={debouncedSearch}
              onRemove={handleRemoveFilter}
              onClearAll={handleClearAll}
            />
          )}
        </div>

        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorState t={t} message={error} onRetry={loadCargos} />
        ) : filteredCargos.length === 0 ? (
          <EmptyState t={t} />
        ) : (
          <>
            <CargoTable
              cargos={filteredCargos}
              t={t}
              lang={lang}
              onCardClick={setSelectedCargo}
            />
            <Pagination
              t={t}
              page={apiFilters.page}
              limit={apiFilters.limit}
              total={total}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
            />
          </>
        )}
      </main>

      <BottomNav t={t} />

      {/* Cargo detail bottom sheet */}
      <BottomSheet
        open={selectedCargo !== null}
        onClose={() => setSelectedCargo(null)}
        title={t.cargoDetails}
      >
        {selectedCargo && (
          <CargoDetailSheet cargo={selectedCargo} t={t} lang={lang} />
        )}
      </BottomSheet>
    </div>
  );
}
