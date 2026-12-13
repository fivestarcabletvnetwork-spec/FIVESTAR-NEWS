import React, { useMemo, useState } from 'react';
import { UI_STRINGS } from '../../data/i18n';
import { CategoryId, Language, NewsArticle } from '../../types/news';
import { CategoryChips } from '../CategoryChips';
import { DistrictFilter } from '../DistrictFilter';
import { ResilientImage } from '../ResilientImage';

interface NewsViewProps {
  language: Language;
  selectedDistrict: string;
  selectedTaluka: string;
  selectedCategory: CategoryId;
  articles: NewsArticle[];
  bookmarkedIds: string[];
  onDistrictChange: (id: string) => void;
  onTalukaChange: (id: string) => void;
  onResetLocation: () => void;
  onCategoryChange: (cat: CategoryId) => void;
  onSelectArticle: (article: NewsArticle) => void;
  onToggleBookmark: (articleId: string) => void;
  onShareArticle: (article: NewsArticle) => void;
}

export const NewsView: React.FC<NewsViewProps> = ({
  language,
  selectedDistrict,
  selectedTaluka,
  selectedCategory,
  articles,
  bookmarkedIds,
  onDistrictChange,
  onTalukaChange,
  onResetLocation,
  onCategoryChange,
  onSelectArticle,
  onToggleBookmark,
  onShareArticle,
}) => {
  const strings = UI_STRINGS[language];
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');
  const [savedOnly, setSavedOnly] = useState(false);

  const displayedArticles = useMemo(() => {
    let list = savedOnly
      ? articles.filter((a) => bookmarkedIds.includes(a.id))
      : [...articles];

    if (sortBy === 'popular') {
      list.sort((a, b) => b.viewsCount - a.viewsCount);
    } else {
      list.sort((a, b) => a.publishedMinutesAgo - b.publishedMinutesAgo);
    }
    return list;
  }, [articles, bookmarkedIds, savedOnly, sortBy]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="font-headline text-[22px] sm:text-[26px] font-bold text-[#222222] dark:text-[#F2F2F4]">
          {strings.newsDeskTitle}
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center bg-[#EFEFEF] dark:bg-[#252529] rounded-lg p-1">
            <button
              type="button"
              onClick={() => setSortBy('latest')}
              className={`px-3 py-1.5 rounded-md text-[12px] font-bold cursor-pointer transition-colors ${
                sortBy === 'latest'
                  ? 'bg-[#FFFFFF] dark:bg-[#1B1B1E] text-[#222222] dark:text-[#F2F2F4] shadow-xs'
                  : 'text-[#555555] dark:text-[#B8B8C0]'
              }`}
            >
              {strings.sortLatest}
            </button>
            <button
              type="button"
              onClick={() => setSortBy('popular')}
              className={`px-3 py-1.5 rounded-md text-[12px] font-bold cursor-pointer transition-colors ${
                sortBy === 'popular'
                  ? 'bg-[#FFFFFF] dark:bg-[#1B1B1E] text-[#222222] dark:text-[#F2F2F4] shadow-xs'
                  : 'text-[#555555] dark:text-[#B8B8C0]'
              }`}
            >
              {strings.sortPopular}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            aria-pressed={savedOnly}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12px] font-bold border cursor-pointer transition-colors ${
              savedOnly
                ? 'bg-[#D71920] text-white border-[#D71920]'
                : 'bg-[#FFFFFF] dark:bg-[#1B1B1E] text-[#222222] dark:text-[#F2F2F4] border-[#E0E0E0] dark:border-[#38383E]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              bookmark
            </span>
            <span>{savedOnly ? strings.savedOnly : strings.allStories}</span>
          </button>
        </div>
      </div>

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

      {displayedArticles.length === 0 ? (
        <div className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-8 text-center flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-[32px] text-[#767676]" aria-hidden="true">
            bookmark_border
          </span>
          <p className="text-[14px] font-bold text-[#555555] dark:text-[#B8B8C0]">
            {savedOnly ? strings.noSavedStories : strings.noResults}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedArticles.map((article) => {
            const isSaved = bookmarkedIds.includes(article.id);
            return (
              <article
                key={article.id}
                className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="relative w-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D71920]"
                >
                  <ResilientImage
                    src={article.imageUrl}
                    alt={article.imageAlt[language]}
                    fallbackLabel={article.locationLabel[language]}
                    className="w-full h-44 object-cover"
                  />
                  {article.isBreaking && (
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-sm bg-[#D71920] text-white text-[10px] font-bold uppercase">
                      {strings.breakingLabel}
                    </span>
                  )}
                </button>
                <div className="p-4 flex-1 flex flex-col gap-2">
                  <span className="text-[11px] font-bold text-[#AE0011] dark:text-[#FFB4AB]">
                    {article.locationLabel[language]}
                  </span>
                  <h2
                    onClick={() => onSelectArticle(article)}
                    className="font-headline text-[17px] font-bold text-[#222222] dark:text-[#F2F2F4] leading-snug cursor-pointer hover:underline"
                  >
                    {article.title[language]}
                  </h2>
                  <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0] line-clamp-2 flex-1">
                    {article.summary[language]}
                  </p>
                  <div className="pt-2.5 border-t border-[#E0E0E0] dark:border-[#38383E] flex items-center justify-between text-[12px] text-[#767676] dark:text-[#8E8E96] tabular-nums">
                    <span>
                      {article.timeLabel[language]} • {article.viewsLabel[language]}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(article.id)}
                        aria-label={isSaved ? strings.saved : strings.save}
                        className="p-1 text-[#555555] dark:text-[#B8B8C0] hover:text-[#D71920] cursor-pointer"
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            isSaved ? 'material-symbols-filled text-[#D71920] dark:text-[#FFB4AB]' : ''
                          }`}
                          aria-hidden="true"
                        >
                          bookmark
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onShareArticle(article)}
                        aria-label={strings.share}
                        className="p-1 text-[#555555] dark:text-[#B8B8C0] hover:text-[#D71920] cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          share
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
