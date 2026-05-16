'use client';

import Image from 'next/image';
import { Language } from '@/types/cargo';
import { Translations } from '@/i18n';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';

interface Props {
  t: Translations;
  lang: Language;
  onLangChange: (lang: Language) => void;
}

export default function Header({ t, lang, onLangChange }: Props) {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-350 mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-6 shrink-0">
          <Image
            src="/logo.jpg"
            alt="Sarbon"
            width={120}
            height={36}
            style={{ width: 'auto', height: '36px' }}
            className="object-contain"
            priority
          />

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-5 text-sm">
            <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors">{t.dashboard}</a>
            <a href="#" className="text-green-600 font-semibold relative">
              {t.cargo}
              <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-green-500 rounded-full" />
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors">{t.myCargo}</a>
            <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors">{t.offers}</a>
            <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors">{t.routes}</a>
            <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors hidden xl:block">{t.drivers}</a>
            <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors hidden xl:block">{t.gps}</a>
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher lang={lang} onChange={onLangChange} />

          {/* Notification icon */}
          <button className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors relative">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>

          {/* User */}
          <div className="flex items-center gap-2 pl-2 border-l border-gray-100 ml-1">
            <div className="w-8 h-8 rounded-full bg-linear-to-br from-green-400 to-green-600 flex items-center justify-center text-xs font-bold text-white">
              S
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-gray-800 leading-tight">sandjey</p>
              <p className="text-[10px] text-green-500">Yuk menejeri</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
