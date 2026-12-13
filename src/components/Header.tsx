import React, { useEffect, useState } from 'react';
import { UI_STRINGS } from '../data/i18n';
import { BREAKING_TICKERS, LOGO_URL } from '../data/newsData';
import { Language, NavTab } from '../types/news';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  unreadCount: number;
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onBreakingClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  activeTab,
  onTabChange,
  unreadCount,
  onOpenSearch,
  onOpenNotifications,
  onBreakingClick,
}) => {
  const strings = UI_STRINGS[language];
  const tickers = BREAKING_TICKERS[language];
  const [tickerIdx, setTickerIdx] = useState(0);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % tickers.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [tickers.length]);

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: strings.navHome },
    { id: 'news', label: strings.navNews },
    { id: 'videos', label: strings.navVideos },
    { id: 'livetv', label: strings.navLiveTv },
    { id: 'more', label: strings.navMore },
  ];

  const langOptions: { id: Language; label: string }[] = [
    { id: 'gu', label: 'ગુ' },
    { id: 'hi', label: 'हि' },
    { id: 'en', label: 'EN' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF] dark:bg-[#1B1B1E] border-b border-[#E0E0E0] dark:border-[#38383E] transition-colors">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-12 lg:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Logo (Preserving exact white backing for logo legibility in both themes) */}
        <button
          type="button"
          onClick={() => onTabChange('home')}
          className="bg-white rounded px-1.5 py-0.5 flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#D71920]"
          aria-label="Fivestar News Home"
        >
          {!logoError ? (
            <img
              src={LOGO_URL}
              alt="Fivestar News"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-8 lg:h-10 w-auto object-contain"
            />
          ) : (
            <span className="font-headline font-bold text-lg text-[#D71920] whitespace-nowrap">
              Fivestar News
            </span>
          )}
        </button>

        {/* Desktop Single-Row Navigation Links */}
        <nav
          aria-label="Desktop Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`relative py-1.5 text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D71920] ${
                  isActive
                    ? 'text-[#D71920] dark:text-[#FFB4AB]'
                    : 'text-[#555555] dark:text-[#B8B8C0] hover:text-[#222222] dark:hover:text-[#F2F2F4]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#D71920] dark:bg-[#FFB4AB] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Utilities: Install App + 3-Language Switcher + Search + Notifications */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <PWAInstallButton language={language} variant="compact" />
          <div
            className="inline-flex items-center bg-[#EFEFEF] dark:bg-[#252529] rounded-full p-0.5"
            role="group"
            aria-label="Language selector"
          >
            {langOptions.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onLanguageChange(opt.id)}
                  aria-pressed={active}
                  className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D71920] ${
                    active
                      ? 'bg-[#D71920] text-white'
                      : 'text-[#555555] dark:text-[#B8B8C0] hover:text-[#222222] dark:hover:text-[#F2F2F4]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={strings.searchTitle}
            className="inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-[#F7F7F8] dark:bg-[#252529] text-[#222222] dark:text-[#F2F2F4] hover:bg-[#EFEFEF] dark:hover:bg-[#2E2E33] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D71920]"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              search
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={`${strings.notificationsTitle}${unreadCount > 0 ? `, ${unreadCount}` : ''}`}
            className="relative inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-[#F7F7F8] dark:bg-[#252529] text-[#222222] dark:text-[#F2F2F4] hover:bg-[#EFEFEF] dark:hover:bg-[#2E2E33] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D71920]"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              notifications
            </span>
            {unreadCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-[#D71920] text-white text-[10px] font-bold tabular-nums"
              >
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Breaking News Red Bar */}
      <div className="bg-[#D71920] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-7 lg:h-8 flex items-center gap-2.5">
          <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-white text-[#D71920] text-[10px] lg:text-[11px] font-bold uppercase tracking-wide shrink-0 whitespace-nowrap">
            {strings.breakingLabel}
          </span>
          <button
            type="button"
            onClick={onBreakingClick}
            className="flex-1 text-left text-[12px] lg:text-[13px] text-white truncate hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            {tickers[tickerIdx]}
          </button>
          <div className="hidden sm:flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setTickerIdx((prev) => (prev - 1 + tickers.length) % tickers.length)}
              aria-label="Previous alert"
              className="w-6 h-6 inline-flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTickerIdx((prev) => (prev + 1) % tickers.length)}
              aria-label="Next alert"
              className="w-6 h-6 inline-flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
