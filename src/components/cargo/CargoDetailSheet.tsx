'use client';

import { Cargo, Language } from '@/types/cargo';
import { Translations } from '@/i18n';
import Flag from '@/components/ui/Flag';

interface Props {
  cargo: Cargo;
  t: Translations;
  lang: Language;
}

const LOAD_TYPE_LABELS: Record<string, string> = {
  SIDE: 'Yondan', REAR: 'Orqadan', TOP: 'Tepadan',
  CRANE: 'Kran', FORKLIFT: 'Forklift', OTHER: 'Boshqa',
};
const TRUCK_LABELS: Record<string, string> = {
  TENT: 'Tent', REF: 'Ref', PLATFORM: 'Platforma',
  TANKER: 'Tanker', CONTAINER: 'Konteyner', TENTED: 'Tentli', BOX: 'BOX',
};

function formatDateTime(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleString('uz-UZ', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  } catch { return dateStr; }
}

function getCargoName(cargo: Cargo, lang: Language): string {
  if (!cargo.cargo_type) return '—';
  const key = `name_${lang}` as keyof typeof cargo.cargo_type;
  return (cargo.cargo_type[key] as string) || cargo.cargo_type.name_en || '—';
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="px-5 py-4 border-b border-gray-50">
      <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">{title}</p>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-1">
      <span className="text-sm text-gray-500 shrink-0">{label}</span>
      <span className="text-sm font-medium text-gray-800 text-right">{value || '—'}</span>
    </div>
  );
}

export default function CargoDetailSheet({ cargo, t, lang }: Props) {
  const loadPoints = cargo.route_points.filter((p) => p.type === 'LOAD');
  const unloadPoints = cargo.route_points.filter((p) => p.type === 'UNLOAD');
  const docKeys = Object.keys(cargo.documents ?? {}).filter((k) => cargo.documents?.[k]);

  const formatPrice = (amount: number | null, currency: string | null, type: string | null) => {
    if (!amount || !currency) return null;
    const sym = currency === 'USD' ? '$' : currency;
    const payType = type === 'CASH' ? t.cash : type ?? '';
    return `${sym}${amount.toLocaleString()} ${payType}`;
  };

  return (
    <div className="pb-8">
      {/* Route */}
      <Section title={t.fullRoute}>
        {loadPoints.map((p, i) => (
          <div key={p.id} className="flex gap-3 mb-3">
            <div className="flex flex-col items-center pt-1">
              <div className="w-3 h-3 rounded-full bg-green-500 shrink-0" />
              {i < loadPoints.length - 1 || unloadPoints.length > 0
                ? <div className="w-0.5 flex-1 bg-gray-200 my-1 min-h-[20px]" />
                : null}
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <Flag code={p.country_code} className="w-4 h-auto rounded-sm" />
                <span className="text-xs font-semibold text-gray-400">{p.country_code}</span>
                <span className="font-bold text-gray-800">{p.city_code}</span>
              </div>
              <p className="text-xs text-gray-500">{p.address || '—'}</p>
              <p className="text-xs text-green-600 mt-0.5 font-medium">{formatDateTime(p.date)}</p>
            </div>
          </div>
        ))}
        {unloadPoints.map((p, i) => (
          <div key={p.id} className="flex gap-3 mb-1">
            <div className="flex flex-col items-center pt-1">
              {i < unloadPoints.length - 1
                ? <><div className="w-3 h-3 rounded-full bg-orange-400 shrink-0" />
                    <div className="w-0.5 flex-1 bg-gray-200 my-1 min-h-[20px]" /></>
                : <div className="w-3 h-3 rounded-full bg-orange-400 shrink-0" />}
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <Flag code={p.country_code} className="w-4 h-auto rounded-sm" />
                <span className="text-xs font-semibold text-gray-400">{p.country_code}</span>
                <span className="font-bold text-gray-800">{p.city_code}</span>
              </div>
              <p className="text-xs text-gray-500">{p.address || '—'}</p>
              <p className="text-xs text-orange-500 mt-0.5 font-medium">{formatDateTime(p.date)}</p>
            </div>
          </div>
        ))}
      </Section>

      {/* Price */}
      <Section title={t.price}>
        <Row label={t.totalPrice} value={
          <span className="text-green-600 font-bold">
            {formatPrice(cargo.payment.total_amount, cargo.payment.total_currency, cargo.payment.remaining_type) ?? t.noData}
          </span>
        } />
        {cargo.payment.with_prepayment && (
          <Row label={t.prepayment} value={
            formatPrice(cargo.payment.prepayment_amount, cargo.payment.prepayment_currency, cargo.payment.prepayment_type)
          } />
        )}
        {cargo.payment.remaining_amount && (
          <Row label={t.remaining} value={
            formatPrice(cargo.payment.remaining_amount, cargo.payment.remaining_currency, cargo.payment.remaining_type)
          } />
        )}
        {cargo.payment.is_negotiable && (
          <span className="inline-block bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-lg mt-1">{t.negotiable}</span>
        )}
      </Section>

      {/* Cargo */}
      <Section title={t.cargoInfo}>
        <Row label="Turi" value={getCargoName(cargo, lang)} />
        {cargo.weight && <Row label={t.weight} value={`${cargo.weight} ${t.ton}`} />}
        {cargo.volume && <Row label="Hajm" value={`${cargo.volume} ${t.m3}`} />}
        {cargo.loading_types.length > 0 && (
          <Row label={t.loadingType} value={
            <div className="flex flex-wrap gap-1 justify-end">
              {cargo.loading_types.map((lt) => (
                <span key={lt} className="bg-green-50 text-green-700 text-xs px-1.5 py-0.5 rounded">
                  {LOAD_TYPE_LABELS[lt] ?? lt}
                </span>
              ))}
            </div>
          } />
        )}
        {cargo.unloading_types.length > 0 && (
          <Row label={t.unloadingType} value={
            <div className="flex flex-wrap gap-1 justify-end">
              {cargo.unloading_types.map((lt) => (
                <span key={lt} className="bg-orange-50 text-orange-700 text-xs px-1.5 py-0.5 rounded">
                  {LOAD_TYPE_LABELS[lt] ?? lt}
                </span>
              ))}
            </div>
          } />
        )}
        {cargo.comment && <Row label={t.comment} value={<span className="text-gray-600 text-xs">{cargo.comment}</span>} />}
      </Section>

      {/* Transport */}
      <Section title={t.transportInfo}>
        <Row label="Mashina turi" value={
          [TRUCK_LABELS[cargo.trailer_plate_type ?? ''], TRUCK_LABELS[cargo.truck_type ?? '']].filter(Boolean).join(' / ') || '—'
        } />
        {cargo.dimensions && <Row label={t.dimensions} value={cargo.dimensions} />}
        <Row label={t.vehiclesAmount} value={
          <span>{cargo.vehicles_left} / {cargo.vehicles_amount}</span>
        } />
        {cargo.adr_enabled && <Row label={t.adr} value={<span className="text-red-500 font-semibold">Sinf {cargo.adr_class}</span>} />}
        {cargo.is_two_drivers_required && (
          <Row label="" value={<span className="bg-yellow-50 text-yellow-600 text-xs px-2 py-0.5 rounded">{t.twoDrivers}</span>} />
        )}
        {cargo.belts_count ? <Row label={t.belts} value={`${cargo.belts_count} ta`} /> : null}
      </Section>

      {/* Documents */}
      <Section title={t.docs}>
        {docKeys.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {docKeys.map((doc) => (
              <span key={doc} className="flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-lg">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {doc}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400">{t.noDocuments}</p>
        )}
      </Section>

      {/* Contact */}
      <Section title={t.contactInfo}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-linear-to-br from-green-400 to-green-600 flex items-center justify-center text-sm font-bold text-white">
              {cargo.contact_name.split(/[\s_]/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('')}
            </div>
            <div>
              <p className="font-semibold text-gray-800">{cargo.contact_name}</p>
              <p className="text-sm text-gray-500">{cargo.contact_phone}</p>
            </div>
          </div>
          <a
            href={`tel:${cargo.contact_phone}`}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-semibold hover:bg-green-600 active:scale-95 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {t.call}
          </a>
        </div>
      </Section>

      <div className="px-5 pt-3">
        <p className="text-xs text-gray-400">{t.created}: {formatDateTime(cargo.created_at)}</p>
      </div>
    </div>
  );
}
