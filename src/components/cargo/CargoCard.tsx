'use client';

import { Cargo, Language } from '@/types/cargo';
import { Translations } from '@/i18n';
import Flag from '@/components/ui/Flag';

const LOAD_TYPE_LABELS: Record<string, string> = {
  SIDE: 'Yondan', REAR: 'Orqadan', TOP: 'Tepadan',
  CRANE: 'Kran', FORKLIFT: 'Forklift', OTHER: 'Boshqa',
};

const TRUCK_LABELS: Record<string, string> = {
  TENT: 'Tent', REF: 'Ref', PLATFORM: 'Platforma',
  TANKER: 'Tanker', CONTAINER: 'Konteyner', TENTED: 'Tentli', BOX: 'BOX',
};

function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return `${dd}.${mm} ${hh}:${min}`;
  } catch {
    return dateStr;
  }
}

function formatPrice(payment: Cargo['payment'], t: Translations): string {
  if (payment.price_request) return t.priceRequest;
  if (payment.is_negotiable) return t.negotiable;
  if (payment.total_amount && payment.total_currency) {
    const symbol = payment.total_currency === 'USD' ? '$' : payment.total_currency;
    const type = payment.remaining_type === 'CASH' ? t.cash : payment.remaining_type || '';
    return `${symbol}${payment.total_amount.toLocaleString()} ${type}`;
  }
  return t.noData;
}

function getCargoName(cargo: Cargo, lang: Language): string {
  if (!cargo.cargo_type) return '—';
  const key = `name_${lang}` as keyof typeof cargo.cargo_type;
  return (cargo.cargo_type[key] as string) || cargo.cargo_type.name_en || '—';
}

function getTruckLabel(truckType: string | null, trailerType: string | null): string {
  const parts: string[] = [];
  if (trailerType) parts.push(TRUCK_LABELS[trailerType] ?? trailerType);
  if (truckType) parts.push(TRUCK_LABELS[truckType] ?? truckType);
  return parts.join(' / ') || '—';
}

interface Props {
  cargo: Cargo;
  t: Translations;
  lang: Language;
  index?: number;
  onClick?: (cargo: Cargo) => void;
}

export default function CargoCard({ cargo, t, lang, index = 0, onClick }: Props) {
  const loadPoint = cargo.route_points.find((p) => p.type === 'LOAD');
  const unloadPoint = cargo.route_points.find((p) => p.type === 'UNLOAD');
  const priceLabel = formatPrice(cargo.payment, t);
  const docKeys = Object.keys(cargo.documents ?? {}).filter((k) => cargo.documents?.[k]);

  const initials = cargo.contact_name
    .split(/[\s_]/).slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '').join('');

  return (
    <div
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden active:scale-[0.985] transition-all cursor-pointer animate-slide-up-card"
      style={{ animationDelay: `${index * 50}ms` }}
      onClick={() => onClick?.(cargo)}
    >
      {/* TOP: Route + Price */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-start justify-between gap-2">
          {/* Route */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {/* FROM */}
            <div className="flex flex-col items-center min-w-0">
              <div className="flex items-center gap-1">
                {loadPoint?.country_code
                  ? <Flag code={loadPoint.country_code} className="w-5 h-auto rounded-sm shrink-0" />
                  : <span className="w-5 h-3.5 bg-gray-200 rounded-sm" />}
                <span className="font-bold text-gray-900 text-base">
                  {loadPoint?.city_code || '—'}
                </span>
              </div>
              <span className="text-[10px] text-gray-400 mt-0.5">
                {loadPoint ? formatDate(loadPoint.date) : '—'}
              </span>
            </div>

            {/* Arrow */}
            <div className="flex flex-col items-center gap-0.5 px-1">
              <div className="flex items-center gap-0.5">
                <div className="w-6 h-px bg-gray-300" />
                <svg className="w-3 h-3 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* TO */}
            <div className="flex flex-col items-center min-w-0">
              <div className="flex items-center gap-1">
                {unloadPoint?.country_code
                  ? <Flag code={unloadPoint.country_code} className="w-5 h-auto rounded-sm shrink-0" />
                  : <span className="w-5 h-3.5 bg-gray-200 rounded-sm" />}
                <span className="font-bold text-gray-900 text-base">
                  {unloadPoint?.city_code || '—'}
                </span>
              </div>
              <span className="text-[10px] text-gray-400 mt-0.5">
                {unloadPoint ? formatDate(unloadPoint.date) : '—'}
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="text-right shrink-0">
            <span className="text-green-600 font-bold text-base">{priceLabel}</span>
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="mx-4 border-t border-gray-100" />

      {/* MIDDLE: Cargo + Transport */}
      <div className="px-4 py-3 flex gap-4">
        {/* Cargo info */}
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">{t.cargoInfo}</p>
          <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
            {cargo.weight && (
              <span className="flex items-center gap-0.5">
                <span className="text-gray-400 text-xs">⚖</span> {cargo.weight}{t.ton}
              </span>
            )}
            {cargo.volume && (
              <span className="flex items-center gap-0.5">
                <span className="text-gray-400 text-xs">📦</span> {cargo.volume}{t.m3}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{getCargoName(cargo, lang)}</p>
          {docKeys.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {docKeys.slice(0, 3).map((doc) => (
                <span key={doc} className="bg-blue-50 text-blue-600 text-[10px] px-1.5 py-0.5 rounded font-medium">
                  {doc}
                </span>
              ))}
              {docKeys.length > 3 && (
                <span className="text-[10px] text-gray-400">+{docKeys.length - 3}</span>
              )}
            </div>
          )}
        </div>

        {/* Transport info */}
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">{t.transportInfo}</p>
          <p className="text-sm text-gray-700 font-medium truncate">
            {getTruckLabel(cargo.truck_type, cargo.trailer_plate_type)}
          </p>
          {(cargo.loading_types.length > 0 || cargo.unloading_types.length > 0) && (
            <div className="flex flex-wrap gap-1 mt-1">
              {cargo.loading_types.map((lt) => (
                <span key={`l-${lt}`} className="inline-flex items-center gap-0.5 bg-green-50 text-green-700 text-[10px] px-1.5 py-0.5 rounded">
                  ↑ {LOAD_TYPE_LABELS[lt] ?? lt}
                </span>
              ))}
              {cargo.unloading_types.map((lt) => (
                <span key={`u-${lt}`} className="inline-flex items-center gap-0.5 bg-orange-50 text-orange-700 text-[10px] px-1.5 py-0.5 rounded">
                  ↓ {LOAD_TYPE_LABELS[lt] ?? lt}
                </span>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-1 mt-1">
            {cargo.adr_enabled && cargo.adr_class && (
              <span className="bg-red-50 text-red-500 text-[10px] px-1.5 py-0.5 rounded font-semibold">
                ADR {cargo.adr_class}
              </span>
            )}
            {cargo.is_two_drivers_required && (
              <span className="bg-yellow-50 text-yellow-600 text-[10px] px-1.5 py-0.5 rounded">
                {t.twoDrivers}
              </span>
            )}
            {cargo.belts_count && (
              <span className="bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded">
                🔗 {cargo.belts_count}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="mx-4 border-t border-gray-100" />

      {/* BOTTOM: Customer + Actions */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-gray-300 to-gray-400 flex items-center justify-center text-xs font-bold text-white shrink-0">
            {initials}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800 leading-tight">{cargo.contact_name}</p>
            <p className="text-xs text-gray-400">{cargo.contact_phone}</p>
          </div>
        </div>

        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            className={`p-2 rounded-full transition-colors ${
              cargo.is_liked ? 'text-red-500 bg-red-50 animate-heart-pop' : 'text-gray-300 hover:text-red-400 hover:bg-red-50'
            }`}
          >
            <svg className="w-5 h-5" fill={cargo.is_liked ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          <button className="p-2 rounded-full text-gray-300 hover:text-blue-400 hover:bg-blue-50 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
