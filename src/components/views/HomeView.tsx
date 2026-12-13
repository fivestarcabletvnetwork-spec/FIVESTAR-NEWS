import React from 'react';
import { UI_STRINGS } from '../../data/i18n';
import {
  LIVE_CHANNELS,
  SPONSORED_AD,
  WEATHER_BULLETINS,
} from '../../data/newsData';
import { CategoryId, Language, NewsArticle } from '../../types/news';
import { CategoryChips } from '../CategoryChips';
import { DistrictFilter } from '../DistrictFilter';
import { ResilientImage } from '../ResilientImage';

interface HomeViewProps {
  language: Language;
  selectedDistrict: string;
  selectedTaluka: string;
  selectedCategory: CategoryId;
  articles: NewsArticle[];
  isFallbackRegion: boolean;
  bookmarkedIds: string[];
  onDistrictChange: (id: string) => void;
  onTalukaChange: (id: string) => void;
  onResetLocation: () => void;
  onCategoryChange: (cat: CategoryId) => void;
  onSelectArticle: (article: NewsArticle) => void;
  onShareArticle: (article: NewsArticle) => void;
  onToggleBookmark: (articleId: string) => void;
  onViewAllNews: () => void;
  onGoLiveTv: () => void;
  onOpenAdInquiry: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  language,
  selectedDistrict,
  selectedTaluka,
  selectedCategory,
  articles,
  isFallbackRegion,
  bookmarkedIds,
  onDistrictChange,
  onTalukaChange,
  onResetLocation,
  onCategoryChange,
  onSelectArticle,
  onShareArticle,
  onToggleBookmark,
  onViewAllNews,
  onGoLiveTv,
  onOpenAdInquiry,
}) => {
  const strings = UI_STRINGS[language];
  const featured = articles[0];
  const restArticles = articles.slice(1);
  const firstTwo = restArticles.slice(0, 2);
  const remaining = restArticles.slice(2);
  const primaryChannel = LIVE_CHANNELS[0];

  const renderSponsoredCard = () => (
    <article className="w-full bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden flex flex-col">
      <div className="px-3.5 py-2 bg-[#F7F7F8] dark:bg-[#252529] border-b border-[#E0E0E0] dark:border-[#38383E] flex items-center justify-between">
        <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0] uppercase tracking-wide">
          {SPONSORED_AD.sponsorTag[language]}
        </span>
        <span className="font-mono text-[11px] font-semibold text-[#555555] dark:text-[#B8B8C0]">
          LOCAL AD
        </span>
      </div>
      <div className="p-3.5 flex items-center gap-3.5">
        <ResilientImage
          src={SPONSORED_AD.imageUrl}
          alt={SPONSORED_AD.imageAlt}
          fallbackLabel={SPONSORED_AD.title[language]}
          className="w-24 h-20 rounded-lg object-cover shrink-0"
        />
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <h3 className="text-[14px] font-bold text-[#222222] dark:text-[#F2F2F4] leading-snug">
            {SPONSORED_AD.title[language]}
          </h3>
          <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0] leading-snug">
            {SPONSORED_AD.description[language]}
          </p>
          <div className="pt-1">
            <a
              href={SPONSORED_AD.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#AE0011] hover:bg-[#D71920] text-white text-[12px] font-bold transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                chat
              </span>
              <span>{SPONSORED_AD.ctaLabel[language]}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );

  const renderAdvertiseBanner = () => (
    <button
      type="button"
      onClick={onOpenAdInquiry}
      className="w-full text-left bg-[#EFEFEF] dark:bg-[#252529] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] py-3 px-3.5 flex items-center justify-between gap-3 hover:bg-[#E5E5E7] dark:hover:bg-[#2E2E33] transition-colors cursor-pointer"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="px-1.5 py-0.5 rounded-sm bg-[#FFFFFF] dark:bg-[#1B1B1E] text-[#767676] dark:text-[#B8B8C0] border border-[#E0E0E0] dark:border-[#38383E] text-[10px] font-bold shrink-0">
          AD
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-[#222222] dark:text-[#F2F2F4] truncate">
            {strings.promoteBusinessTitle}
          </p>
          <p className="text-[11px] text-[#555555] dark:text-[#B8B8C0] truncate">
            {strings.promoteBusinessDesc}
          </p>
        </div>
      </div>
      <span className="text-[12px] font-bold text-[#AE0011] dark:text-[#FFB4AB] whitespace-nowrap shrink-0">
        {strings.advertiseCta}
      </span>
    </button>
  );

  const renderNewsRow = (article: NewsArticle) => {
    const isSaved = bookmarkedIds.includes(article.id);
    return (
      <article
        key={article.id}
        className="w-full bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-3.5 flex items-start gap-3.5 hover:bg-[#F7F7F8] dark:hover:bg-[#252529] transition-colors duration-150"
      >
        <div
          onClick={() => onSelectArticle(article)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectArticle(article);
            }
          }}
          role="button"
          tabIndex={0}
          className="flex-1 min-w-0 flex flex-col gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D71920] rounded"
        >
          <span className="text-[11px] font-bold text-[#AE0011] dark:text-[#FFB4AB]">
            {article.locationLabel[language]}
          </span>
          <h3 className="text-[14px] sm:text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4] leading-snug text-balance">
            {article.title[language]}
          </h3>
          <div className="flex items-center gap-2 text-[12px] text-[#767676] dark:text-[#8E8E96] tabular-nums pt-0.5">
            <span>{article.timeLabel[language]}</span>
            <span aria-hidden="true">•</span>
            <span>{article.viewsLabel[language]}</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onSelectArticle(article)}
            className="block rounded-lg overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D71920]"
            aria-label={article.title[language]}
          >
            <ResilientImage
              src={article.imageUrl}
              alt={article.imageAlt[language]}
              fallbackLabel={article.locationLabel[language]}
              className="w-24 h-20 sm:w-28 sm:h-22 rounded-lg object-cover"
            />
          </button>
          <button
            type="button"
            onClick={() => onToggleBookmark(article.id)}
            aria-label={isSaved ? strings.saved : strings.save}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0] hover:text-[#D71920] dark:hover:text-[#FFB4AB] cursor-pointer px-1 py-0.5"
          >
            <span
              className={`material-symbols-outlined text-[15px] ${
                isSaved ? 'material-symbols-filled text-[#D71920] dark:text-[#FFB4AB]' : ''
              }`}
              aria-hidden="true"
            >
              bookmark
            </span>
            <span>{isSaved ? strings.saved : strings.save}</span>
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      {/* Main Feed Column */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        <DistrictFilter
          language={language}
          selectedDistrict={selectedDistrict}
          selectedTaluka={selectedTaluka}
          onDistrictChange={onDistrictChange}
          onTalukaChange={onTalukaChange}
          onReset={onResetLocation}
        />

        <CategoryChips
          language={language}
          selectedCategory={selectedCategory}
          onSelectCategory={onCategoryChange}
        />

        {isFallbackRegion && (
          <div className="bg-[#FFE9E6] dark:bg-[#252529] border border-[#D71920]/25 dark:border-[#38383E] rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-3">
            <p className="text-[12px] font-bold text-[#690006] dark:text-[#FFB4AB]">
              {strings.showingAllRegional}
            </p>
            <button
              type="button"
              onClick={onResetLocation}
              className="text-[12px] font-bold text-[#AE0011] dark:text-[#FFB4AB] hover:underline shrink-0 cursor-pointer"
            >
              {strings.resetFilter}
            </button>
          </div>
        )}

        {/* Featured Breaking Story Card */}
        {featured && (
          <section aria-label="Featured Story">
            <article className="w-full bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden">
              <button
                type="button"
                onClick={() => onSelectArticle(featured)}
                className="relative w-full block text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#D71920]"
              >
                <ResilientImage
                  src={featured.imageUrl}
                  alt={featured.imageAlt[language]}
                  fallbackLabel={featured.locationLabel[language]}
                  className="w-full h-48 sm:h-64 lg:h-80 object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                {featured.badgeLabel && (
                  <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-sm bg-[#D71920] text-white text-[11px] font-bold uppercase tracking-wide">
                    {featured.badgeLabel[language]}
                  </span>
                )}
              </button>

              <div className="p-4 sm:p-5 flex flex-col gap-2.5">
                <div
                  onClick={() => onSelectArticle(featured)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectArticle(featured);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="flex flex-col gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D71920] rounded"
                >
                  <span className="text-[11px] font-bold text-[#D71920] dark:text-[#FFB4AB] uppercase tracking-wide">
                    {featured.locationLabel[language]}
                  </span>
                  <h1 className="font-headline text-[20px] sm:text-[26px] leading-[1.3] font-bold text-[#222222] dark:text-[#F2F2F4] text-balance">
                    {featured.title[language]}
                  </h1>
                  <p className="text-[15px] leading-[1.55] text-[#555555] dark:text-[#B8B8C0] text-pretty">
                    {featured.summary[language]}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#E0E0E0] dark:border-[#38383E] flex items-center justify-between gap-2">
                  <span className="text-[12px] sm:text-[13px] text-[#767676] dark:text-[#8E8E96] tabular-nums truncate">
                    {featured.timeLabel[language]} • {strings.reporterPrefix}{' '}
                    {featured.reporter[language]}
                  </span>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(featured.id)}
                      className="inline-flex items-center gap-1 min-h-[36px] px-2 text-[#555555] dark:text-[#B8B8C0] hover:text-[#D71920] dark:hover:text-[#FFB4AB] text-[13px] font-bold cursor-pointer"
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          bookmarkedIds.includes(featured.id)
                            ? 'material-symbols-filled text-[#D71920] dark:text-[#FFB4AB]'
                            : ''
                        }`}
                        aria-hidden="true"
                      >
                        bookmark
                      </span>
                      <span className="hidden sm:inline">
                        {bookmarkedIds.includes(featured.id) ? strings.saved : strings.save}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onShareArticle(featured)}
                      className="inline-flex items-center gap-1 min-h-[36px] px-2 text-[#AE0011] dark:text-[#FFB4AB] text-[13px] font-bold cursor-pointer hover:underline"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        share
                      </span>
                      <span>{strings.share}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* Latest News Feed */}
        <section aria-label={strings.latestTitle} className="flex flex-col gap-3">
          <div className="flex items-center justify-between pt-1">
            <h2 className="font-headline text-[18px] sm:text-[20px] font-bold text-[#222222] dark:text-[#F2F2F4]">
              {strings.latestTitle}
            </h2>
            <button
              type="button"
              onClick={onViewAllNews}
              className="text-[13px] font-bold text-[#AE0011] dark:text-[#FFB4AB] hover:underline cursor-pointer min-h-[36px] px-1"
            >
              {strings.viewAll}
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {firstTwo.map((article) => renderNewsRow(article))}

            {/* Mobile-Only Inline Sponsored Business Ad & Banner matching Stitch Mobile Layout */}
            <div className="lg:hidden flex flex-col gap-3">
              {renderSponsoredCard()}
              {renderAdvertiseBanner()}
            </div>

            {remaining.map((article) => renderNewsRow(article))}
          </div>
        </section>
      </div>

      {/* Desktop Editorial Sidebar */}
      <aside className="hidden lg:flex lg:col-span-4 flex-col gap-5 sticky top-28">
        {/* Live TV Quick Watch Card */}
        <section className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#141416] text-white flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#D71920]" aria-hidden="true" />
              {strings.liveTag}
            </span>
            <span className="text-[11px] text-[#B8B8C0] tabular-nums">
              {primaryChannel.viewers} watching
            </span>
          </div>
          <div className="relative">
            <ResilientImage
              src={primaryChannel.posterUrl}
              alt={primaryChannel.programTitle[language]}
              className="w-full h-40 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-3.5">
              <p className="text-[14px] font-bold text-white leading-snug">
                {primaryChannel.programTitle[language]}
              </p>
            </div>
          </div>
          <div className="p-3.5 flex items-center justify-between gap-3">
            <span className="text-[12px] text-[#555555] dark:text-[#B8B8C0] truncate">
              {primaryChannel.anchor[language]}
            </span>
            <button
              type="button"
              onClick={onGoLiveTv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D71920] hover:bg-[#AE0011] text-white text-[12px] font-bold shrink-0 cursor-pointer transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                live_tv
              </span>
              <span>{strings.watchLiveTv}</span>
            </button>
          </div>
        </section>

        {/* Desktop Sponsored Local Business Card */}
        {renderSponsoredCard()}

        {/* Regional Weather & Reservoir Bulletin */}
        <section className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-[#00588F] dark:text-[#9ACBFF]" aria-hidden="true">
              water_drop
            </span>
            <h3 className="text-[14px] font-bold text-[#222222] dark:text-[#F2F2F4]">
              {strings.regionalBulletinTitle}
            </h3>
          </div>
          <div className="divide-y divide-[#E0E0E0] dark:divide-[#38383E]">
            {WEATHER_BULLETINS.map((row) => (
              <div
                key={row.district.en}
                className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-[13px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                    {row.district[language]}
                  </p>
                  <p className="text-[11px] text-[#555555] dark:text-[#B8B8C0]">
                    {row.status[language]}
                  </p>
                </div>
                <span className="font-mono text-[13px] font-semibold text-[#00588F] dark:text-[#9ACBFF] tabular-nums">
                  {row.rainfall}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Desktop Ad Inquiry Banner */}
        {renderAdvertiseBanner()}
      </aside>
    </div>
  );
};
