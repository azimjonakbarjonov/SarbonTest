'use client';

import { Cargo, Language } from '@/types/cargo';
import { Translations } from '@/i18n';
import CargoRow from './CargoRow';
import CargoCard from './CargoCard';

interface Props {
  cargos: Cargo[];
  t: Translations;
  lang: Language;
  onCardClick?: (cargo: Cargo) => void;
}

export default function CargoTable({ cargos, t, lang, onCardClick }: Props) {
  return (
    <>
      {/* Mobile: card list */}
      <div className="flex flex-col gap-3 lg:hidden">
        {cargos.map((cargo, i) => (
          <CargoCard
            key={cargo.id}
            cargo={cargo}
            t={t}
            lang={lang}
            index={i}
            onClick={onCardClick}
          />
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden lg:block bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-225">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{t.fromCity}</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{t.toCity}</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{t.price}</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{t.cargoInfo}</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{t.transportInfo}</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{t.customer}</th>
                <th className="px-4 py-3 w-20" />
              </tr>
            </thead>
            <tbody>
              {cargos.map((cargo) => (
                <CargoRow
                  key={cargo.id}
                  cargo={cargo}
                  t={t}
                  lang={lang}
                  onClick={onCardClick}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
