'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

// Кнопка «наверх» на телефоне и планшете (на lg+ скрыта). Появляется, когда прокручено почти на экран.
// z-40: ниже шапки, мобильного меню и просмотрщиков. Плавность прокрутки задаёт html { scroll-behavior } в globals.css.
export default function ScrollTopButton() {
  const t = useTranslations('common');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <button
      type="button"
      aria-label={t('scrollTop')}
      onClick={() => window.scrollTo({ top: 0 })}
      className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#ff2438]/85 text-white shadow-[0_8px_20px_-6px_rgba(255,36,56,0.65)] transition-[opacity,translate,visibility] duration-300 active:bg-[#ff2438] motion-reduce:transition-none lg:hidden ${
        visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
      }`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
