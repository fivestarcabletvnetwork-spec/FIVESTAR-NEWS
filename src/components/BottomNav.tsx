import React from 'react';
import { UI_STRINGS } from '../data/i18n';
import { Language, NavTab } from '../types/news';

interface BottomNavProps {
  language: Language;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  language,
  activeTab,
  onTabChange,
}) => {
  const strings = UI_STRINGS[language];

  const items: { id: NavTab; label: string; icon: string; hasLiveIndicator?: boolean }[] = [
    { id: 'home', label: strings.navHome, icon: 'home' },
    { id: 'news', label: strings.navNews, icon: 'newspaper' },
    { id: 'videos', label: strings.navVideos, icon: 'play_circle' },
    { id: 'livetv', label: strings.navLiveTv, icon: 'live_tv', hasLiveIndicator: true },
    { id: 'more', label: strings.navMore, icon: 'menu' },
  ];

  return (
    <nav
      aria-label="Main Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FFFFFF]/95 dark:bg-[#1B1B1E]/95 backdrop-blur-md border-t border-[#E0E0E0] dark:border-[#38383E] h-[52px] px-1 grid grid-cols-5 items-center"
    >
      {items.map((item) => {
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onTabChange(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 h-full min-h-[44px] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#D71920] ${
              active
                ? 'text-[#D71920] dark:text-[#FFB4AB]'
                : 'text-[#555555] dark:text-[#B8B8C0] hover:text-[#222222] dark:hover:text-[#F2F2F4]'
            }`}
          >
            <span className="relative inline-flex items-center justify-center">
              <span
                className={`material-symbols-outlined text-[21px] ${
                  active ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              {item.hasLiveIndicator && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-[#D71920]"
                />
              )}
            </span>
            <span className="text-[10px] font-bold leading-none whitespace-nowrap truncate max-w-full px-0.5">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
