'use client';

import { useLanguage } from '@/lib/i18n/LanguageContext';

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 font-mono-label text-[11px] uppercase tracking-[0.18em]">
      <button
        onClick={() => setLang('en')}
        className={lang === 'en' ? 'text-[#b63a2a]' : 'text-current opacity-50 hover:opacity-100'}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
      <span className="opacity-30">/</span>
      <button
        onClick={() => setLang('id')}
        className={lang === 'id' ? 'text-[#b63a2a]' : 'text-current opacity-50 hover:opacity-100'}
        aria-pressed={lang === 'id'}
      >
        ID
      </button>
    </div>
  );
}
