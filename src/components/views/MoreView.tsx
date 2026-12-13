import React from 'react';
import { UI_STRINGS } from '../../data/i18n';
import { DISTRICTS } from '../../data/locations';
import { CitizenTip, Language, NewsArticle, TextSize } from '../../types/news';
import { ResilientImage } from '../ResilientImage';
import { PWAInstallButton } from '../PWAInstallButton';

interface MoreViewProps {
  language: Language;
  theme: 'light' | 'dark';
  textSize: TextSize;
  defaultDistrict: string;
  bookmarkedArticles: NewsArticle[];
  submittedTips: CitizenTip[];
  userEmail: string | null;
  userRole: 'admin' | 'reporter' | 'reader';
  onLanguageChange: (lang: Language) => void;
  onThemeChange: (theme: 'light' | 'dark') => void;
  onTextSizeChange: (size: TextSize) => void;
  onDefaultDistrictChange: (districtId: string) => void;
  onSelectArticle: (article: NewsArticle) => void;
  onToggleBookmark: (articleId: string) => void;
  onOpenTipModal: () => void;
  onOpenAdInquiry: () => void;
  onOpenNewsroomDesk: () => void;
}

export const MoreView: React.FC<MoreViewProps> = ({
  language,
  theme,
  textSize,
  defaultDistrict,
  bookmarkedArticles,
  submittedTips,
  userEmail,
  userRole,
  onLanguageChange,
  onThemeChange,
  onTextSizeChange,
  onDefaultDistrictChange,
  onSelectArticle,
  onToggleBookmark,
  onOpenTipModal,
  onOpenAdInquiry,
  onOpenNewsroomDesk,
}) => {
  const strings = UI_STRINGS[language];

  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-headline text-[22px] sm:text-[26px] font-bold text-[#222222] dark:text-[#F2F2F4]">
        {strings.moreTitle}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Preferences & Services */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* Install App on Phone Card */}
          <PWAInstallButton language={language} variant="card" />

          {/* Admin & Reporter Firebase Auth Card */}
          <section className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                Admin & Reporter Desk
              </h2>
              <p className="text-[12px] text-[#555555] dark:text-[#B8B8C0] mt-0.5 truncate">
                {userEmail
                  ? `${userEmail} (${userRole.toUpperCase()})`
                  : 'Sign in with Google for Firebase publishing & moderation'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenNewsroomDesk}
              className="px-3.5 py-2 rounded-lg bg-[#D71920] hover:bg-[#AE0011] text-white text-[12px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              {userEmail ? 'Open Desk' : 'Sign In'}
            </button>
          </section>

          <section className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-4 flex flex-col gap-4">
            <h2 className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4]">
              {strings.preferencesTitle}
            </h2>

            {/* Language Preference */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-[13px] font-bold text-[#555555] dark:text-[#B8B8C0]">
                {strings.languageLabel}
              </span>
              <div className="inline-flex items-center bg-[#EFEFEF] dark:bg-[#252529] rounded-lg p-1">
                {(
                  [
                    { id: 'gu', label: 'ગુજરાતી' },
                    { id: 'hi', label: 'हिन्दी' },
                    { id: 'en', label: 'English' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onLanguageChange(item.id)}
                    className={`px-2.5 py-1.5 rounded-md text-[12px] font-bold cursor-pointer transition-colors ${
                      language === item.id
                        ? 'bg-[#D71920] text-white'
                        : 'text-[#555555] dark:text-[#B8B8C0]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Mode */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E0E0E0] dark:border-[#38383E]">
              <span className="text-[13px] font-bold text-[#555555] dark:text-[#B8B8C0]">
                {strings.themeLabel}
              </span>
              <div className="inline-flex items-center bg-[#EFEFEF] dark:bg-[#252529] rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => onThemeChange('light')}
                  className={`px-3 py-1.5 rounded-md text-[12px] font-bold cursor-pointer transition-colors ${
                    theme === 'light'
                      ? 'bg-[#FFFFFF] text-[#222222] shadow-xs'
                      : 'text-[#B8B8C0]'
                  }`}
                >
                  {strings.lightMode}
                </button>
                <button
                  type="button"
                  onClick={() => onThemeChange('dark')}
                  className={`px-3 py-1.5 rounded-md text-[12px] font-bold cursor-pointer transition-colors ${
                    theme === 'dark'
                      ? 'bg-[#1B1B1E] text-[#F2F2F4] shadow-xs'
                      : 'text-[#555555]'
                  }`}
                >
                  {strings.darkMode}
                </button>
              </div>
            </div>

            {/* Reading Font Size */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E0E0E0] dark:border-[#38383E]">
              <span className="text-[13px] font-bold text-[#555555] dark:text-[#B8B8C0]">
                {strings.textSizeLabel}
              </span>
              <div className="inline-flex items-center bg-[#EFEFEF] dark:bg-[#252529] rounded-lg p-1">
                {(['sm', 'md', 'lg'] as TextSize[]).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => onTextSizeChange(sz)}
                    className={`px-3 py-1.5 rounded-md text-[12px] font-bold uppercase cursor-pointer transition-colors ${
                      textSize === sz
                        ? 'bg-[#FFFFFF] dark:bg-[#1B1B1E] text-[#222222] dark:text-[#F2F2F4] shadow-xs'
                        : 'text-[#555555] dark:text-[#B8B8C0]'
                    }`}
                  >
                    {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>
            </div>

            {/* Default District */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E0E0E0] dark:border-[#38383E]">
              <label
                htmlFor="default-district-select"
                className="text-[13px] font-bold text-[#555555] dark:text-[#B8B8C0]"
              >
                {strings.homeDistrictLabel}
              </label>
              <select
                id="default-district-select"
                value={defaultDistrict}
                onChange={(e) => onDefaultDistrictChange(e.target.value)}
                className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] text-[#222222] dark:text-[#F2F2F4] text-[13px] py-1.5 px-3"
              >
                {DISTRICTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label[language]}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Citizen Reporter Card */}
          <section className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-4 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                  {strings.citizenReporterTitle}
                </h2>
                <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0] mt-0.5">
                  {strings.citizenReporterDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenTipModal}
                className="px-3.5 py-2 rounded-lg bg-[#D71920] hover:bg-[#AE0011] text-white text-[12px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {strings.submitTipBtn}
              </button>
            </div>

            {submittedTips.length > 0 && (
              <div className="pt-2 border-t border-[#E0E0E0] dark:border-[#38383E] flex flex-col gap-2">
                {submittedTips.slice(0, 3).map((tip) => (
                  <div
                    key={tip.id}
                    className="p-2.5 rounded-lg bg-[#F7F7F8] dark:bg-[#252529] text-[12px]"
                  >
                    <p className="font-bold text-[#222222] dark:text-[#F2F2F4]">
                      {tip.headline}
                    </p>
                    <p className="text-[#555555] dark:text-[#B8B8C0] mt-0.5">
                      {tip.name} • {tip.submittedAt}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Local Business Ad Inquiry Card */}
          <section className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                {strings.promoteBusinessTitle}
              </h2>
              <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0] mt-0.5">
                {strings.promoteBusinessDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAdInquiry}
              className="px-3.5 py-2 rounded-lg border border-[#AE0011] dark:border-[#FFB4AB] text-[#AE0011] dark:text-[#FFB4AB] text-[12px] font-bold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#FFE9E6] dark:hover:bg-[#252529] transition-colors"
            >
              {strings.advertiseCta}
            </button>
          </section>
        </div>

        {/* Saved / Bookmarked Stories */}
        <section className="lg:col-span-6 bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4]">
              {strings.savedStoriesTitle}
            </h2>
            <span className="text-[12px] font-mono text-[#767676] dark:text-[#8E8E96] tabular-nums">
              {bookmarkedArticles.length}
            </span>
          </div>

          {bookmarkedArticles.length === 0 ? (
            <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0] py-6 text-center">
              {strings.noSavedStories}
            </p>
          ) : (
            <div className="divide-y divide-[#E0E0E0] dark:divide-[#38383E]">
              {bookmarkedArticles.map((article) => (
                <div key={article.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                  <ResilientImage
                    src={article.imageUrl}
                    alt={article.imageAlt[language]}
                    className="w-20 h-16 rounded-lg object-cover shrink-0 cursor-pointer"
                  />
                  <div
                    onClick={() => onSelectArticle(article)}
                    className="flex-1 min-w-0 cursor-pointer"
                  >
                    <p className="text-[11px] font-bold text-[#AE0011] dark:text-[#FFB4AB]">
                      {article.locationLabel[language]}
                    </p>
                    <h3 className="text-[14px] font-bold text-[#222222] dark:text-[#F2F2F4] leading-snug hover:underline">
                      {article.title[language]}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(article.id)}
                    aria-label="Remove bookmark"
                    className="p-1.5 text-[#D71920] dark:text-[#FFB4AB] cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px] material-symbols-filled" aria-hidden="true">
                      bookmark
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
