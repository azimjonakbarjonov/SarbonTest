"use client";

import { Cargo, Language } from "@/types/cargo";
import { Translations } from "@/i18n";
import Flag from "@/components/ui/Flag";

interface Props {
  cargo: Cargo;
  t: Translations;
  lang: Language;
  onClick?: (cargo: Cargo) => void;
}

function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${dd}.${mm}.${yyyy} ${hh}:${min}`;
  } catch {
    return dateStr;
  }
}

function formatPrice(payment: Cargo["payment"], t: Translations): string {
  if (payment.price_request) return t.priceRequest;
  if (payment.is_negotiable) return t.negotiable;
  if (payment.total_amount && payment.total_currency) {
    const symbol =
      payment.total_currency === "USD" ? "$" : payment.total_currency;
    const type =
      payment.remaining_type === "CASH" ? t.cash : payment.remaining_type || "";
    return `${symbol}${payment.total_amount.toLocaleString()} ${type}`;
  }
  return t.noData;
}

const TRUCK_LABELS: Record<string, string> = {
  TENT: "Tent",
  REF: "Ref",
  PLATFORM: "Platforma",
  TANKER: "Tanker",
  CONTAINER: "Konteyner",
  LOWBOY: "Lowboy",
  TENTED: "Tentli",
  OPEN: "Ochiq",
  BOX: "Yopiq (BOX)",
};

const LOAD_TYPE_LABELS: Record<string, string> = {
  SIDE: "Yondan",
  REAR: "Orqadan",
  TOP: "Tepadan",
  CRANE: "Kran",
  FORKLIFT: "Forklift",
  OTHER: "Boshqa",
};

function getTruckLabel(
  truckType: string | null,
  trailerType: string | null,
): string {
  const parts: string[] = [];
  if (trailerType) parts.push(TRUCK_LABELS[trailerType] ?? trailerType);
  if (truckType) parts.push(TRUCK_LABELS[truckType] ?? truckType);
  return parts.join(" / ") || "—";
}

function translateLoadType(code: string): string {
  return LOAD_TYPE_LABELS[code] ?? code;
}

function getCargoName(cargo: Cargo, lang: Language): string {
  if (!cargo.cargo_type) return "—";
  const key = `name_${lang}` as keyof typeof cargo.cargo_type;
  return (cargo.cargo_type[key] as string) || cargo.cargo_type.name_en || "—";
}

export default function CargoRow({ cargo, t, lang, onClick }: Props) {
  const loadPoint = cargo.route_points.find((p) => p.type === "LOAD");
  const unloadPoint = cargo.route_points.find((p) => p.type === "UNLOAD");
  const priceLabel = formatPrice(cargo.payment, t);

  const initials = cargo.contact_name
    .split(/[\s_]/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

  const docKeys = Object.keys(cargo.documents ?? {}).filter(
    (k) => cargo.documents?.[k],
  );

  return (
    <tr
      className="border-b border-gray-100 hover:bg-green-50/40 transition-colors cursor-pointer"
      onClick={() => onClick?.(cargo)}
    >
      {/* FROM */}
      <td className="px-4 py-3">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            {loadPoint?.country_code
              ? <Flag code={loadPoint.country_code} className="w-5 h-auto rounded-sm shrink-0" />
              : <span className="w-5 h-3.5 bg-gray-200 rounded-sm" />}
            <span className="text-xs font-semibold text-gray-400 uppercase">
              {loadPoint?.country_code}
            </span>
            <span className="font-bold text-gray-800">
              {loadPoint?.city_code || "—"}
            </span>
          </div>
          <span className="text-xs text-gray-400 ml-6">
            {loadPoint ? formatDate(loadPoint.date) : "—"}
          </span>
        </div>
      </td>

      {/* TO */}
      <td className="px-4 py-3">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            {unloadPoint?.country_code
              ? <Flag code={unloadPoint.country_code} className="w-5 h-auto rounded-sm shrink-0" />
              : <span className="w-5 h-3.5 bg-gray-200 rounded-sm" />}
            <span className="text-xs font-semibold text-gray-400 uppercase">
              {unloadPoint?.country_code}
            </span>
            <span className="font-bold text-gray-800">
              {unloadPoint?.city_code || "—"}
            </span>
          </div>
          <span className="text-xs text-gray-400 ml-6">
            {unloadPoint ? formatDate(unloadPoint.date) : "—"}
          </span>
        </div>
      </td>

      {/* PRICE */}
      <td className="px-4 py-3">
        <span className="text-green-600 font-bold text-sm">{priceLabel}</span>
      </td>

      {/* CARGO INFO */}
      <td className="px-4 py-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 text-sm text-gray-600">
            {cargo.weight && (
              <span className="flex items-center gap-1">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                  />
                </svg>
                {cargo.weight} {t.ton}
              </span>
            )}
            {cargo.volume && (
              <span className="flex items-center gap-1">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
                {cargo.volume} {t.m3}
              </span>
            )}
          </div>
          <div className="text-xs text-gray-500">
            {getCargoName(cargo, lang)}
            {cargo.loading_types.length > 0 && (
              <span className="ml-1 text-gray-400">
                •{" "}
                {cargo.loading_types
                  .map((lt) =>
                    lt === "SIDE"
                      ? "Yondan"
                      : lt === "REAR"
                        ? "Orqadan"
                        : lt === "TOP"
                          ? "Tepadan"
                          : lt,
                  )
                  .join(", ")}
              </span>
            )}
          </div>
          {docKeys.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {docKeys.slice(0, 3).map((doc) => (
                <span
                  key={doc}
                  className="bg-blue-50 text-blue-600 text-xs px-1.5 py-0.5 rounded"
                >
                  {doc}
                </span>
              ))}
              {docKeys.length > 3 && (
                <span className="text-xs text-gray-400">
                  +{docKeys.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </td>

      {/* TRANSPORT */}
      <td className="px-4 py-3 max-w-[200px]">
        <div className="flex flex-col gap-1.5">
          {/* Truck type */}
          <span className="text-sm font-medium text-gray-700 leading-tight">
            {getTruckLabel(cargo.truck_type, cargo.trailer_plate_type)}
          </span>

          {/* Loading / unloading as one compact line */}
          {(cargo.loading_types.length > 0 || cargo.unloading_types.length > 0) && (
            <div className="flex flex-wrap gap-1">
              {cargo.loading_types.map((lt) => (
                <span
                  key={`load-${lt}`}
                  className="inline-flex items-center gap-0.5 bg-green-50 text-green-700 text-xs px-1.5 py-0.5 rounded"
                >
                  <span className="text-green-400">↑</span>
                  {translateLoadType(lt)}
                </span>
              ))}
              {cargo.unloading_types.map((lt) => (
                <span
                  key={`unload-${lt}`}
                  className="inline-flex items-center gap-0.5 bg-orange-50 text-orange-700 text-xs px-1.5 py-0.5 rounded"
                >
                  <span className="text-orange-400">↓</span>
                  {translateLoadType(lt)}
                </span>
              ))}
            </div>
          )}

          {/* Extra badges */}
          <div className="flex flex-wrap gap-1">
            {cargo.adr_enabled && cargo.adr_class && (
              <span className="bg-red-50 text-red-500 text-xs px-1.5 py-0.5 rounded font-semibold">
                ADR {cargo.adr_class}
              </span>
            )}
            {cargo.is_two_drivers_required && (
              <span className="bg-yellow-50 text-yellow-600 text-xs px-1.5 py-0.5 rounded">
                {t.twoDrivers}
              </span>
            )}
            {cargo.belts_count && (
              <span className="bg-gray-100 text-gray-500 text-xs px-1.5 py-0.5 rounded">
                🔗 {cargo.belts_count} {t.belts}
              </span>
            )}
          </div>
        </div>
      </td>

      {/* CUSTOMER */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs font-bold text-gray-600 shrink-0">
            {initials}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800 leading-tight">
              {cargo.contact_name}
            </p>
            <p className="text-xs text-gray-500">{cargo.contact_phone}</p>
          </div>
        </div>
      </td>

      {/* ACTIONS */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            className={`p-1.5 rounded-full transition-colors ${
              cargo.is_liked
                ? "text-red-500 bg-red-50"
                : "text-gray-400 hover:text-red-400 hover:bg-red-50"
            }`}
            title={t.favorite}
          >
            <svg
              className="w-4 h-4"
              fill={cargo.is_liked ? "currentColor" : "none"}
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
          <button className="p-1.5 rounded-full text-gray-400 hover:text-blue-400 hover:bg-blue-50 transition-colors">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
              />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  );
}
