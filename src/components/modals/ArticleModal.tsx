import React, { useEffect } from 'react';
import { UI_STRINGS } from '../../data/i18n';
import { Language, NewsArticle, TextSize } from '../../types/news';
import { ResilientImage } from '../ResilientImage';

interface ArticleModalProps {
  article: NewsArticle | null;
  relatedArticles: NewsArticle[];
  language: Language;
  textSize: TextSize;
  isBookmarked: boolean;
  onClose: () => void;
  onSelectArticle: (article: NewsArticle) => void;
  onToggleBookmark: (articleId: string) => void;
  onShare: (article: NewsArticle) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  relatedArticles,
  language,
  textSize,
  isBookmarked,
  onClose,
  onSelectArticle,
  onToggleBookmark,
  onShare,
}) => {
  const strings = UI_STRINGS[language];

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  const bodySizeClass =
    textSize === 'sm'
      ? 'text-[14px] leading-[1.65]'
      : textSize === 'lg'
        ? 'text-[18px] leading-[1.75]'
        : 'text-[16px] leading-[1.7]';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-t-2xl sm:rounded-2xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-[#E0E0E0] dark:border-[#38383E] flex items-center justify-between gap-3">
          <span className="text-[12px] font-bold text-[#D71920] dark:text-[#FFB4AB] truncate">
            {article.locationLabel[language]}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleBookmark(article.id)}
              aria-label={isBookmarked ? strings.saved : strings.save}
              className="w-9 h-9 rounded-full bg-[#F7F7F8] dark:bg-[#252529] flex items-center justify-center text-[#222222] dark:text-[#F2F2F4] cursor-pointer"
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  isBookmarked ? 'material-symbols-filled text-[#D71920] dark:text-[#FFB4AB]' : ''
                }`}
                aria-hidden="true"
              >
                bookmark
              </span>
            </button>
            <button
              type="button"
              onClick={() => onShare(article)}
              aria-label={strings.share}
              className="w-9 h-9 rounded-full bg-[#F7F7F8] dark:bg-[#252529] flex items-center justify-center text-[#222222] dark:text-[#F2F2F4] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                share
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={strings.close}
              className="w-9 h-9 rounded-full bg-[#F7F7F8] dark:bg-[#252529] flex items-center justify-center text-[#222222] dark:text-[#F2F2F4] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 flex flex-col gap-4">
          <h2
            id="article-modal-title"
            className="font-headline text-[22px] sm:text-[26px] font-bold leading-snug text-[#222222] dark:text-[#F2F2F4] text-balance"
          >
            {article.title[language]}
          </h2>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#767676] dark:text-[#8E8E96] tabular-nums">
            <span>{strings.reporterPrefix} {article.reporter[language]}</span>
            <span aria-hidden="true">•</span>
            <span>{article.timeLabel[language]}</span>
            <span aria-hidden="true">•</span>
            <span>{article.readTime[language]}</span>
            <span aria-hidden="true">•</span>
            <span>{article.viewsLabel[language]}</span>
          </div>

          <ResilientImage
            src={article.imageUrl}
            alt={article.imageAlt[language]}
            className="w-full h-56 sm:h-72 rounded-xl object-cover"
          />

          <p className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4] leading-relaxed">
            {article.summary[language]}
          </p>

          <div className={`flex flex-col gap-3.5 text-[#222222] dark:text-[#F2F2F4] ${bodySizeClass}`}>
            {article.body[language].map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          {relatedArticles.length > 0 && (
            <div className="pt-4 mt-2 border-t border-[#E0E0E0] dark:border-[#38383E] flex flex-col gap-3">
              <h3 className="text-[14px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                {strings.relatedStories}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedArticles.slice(0, 2).map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectArticle(rel)}
                    className="text-left p-2.5 rounded-lg bg-[#F7F7F8] dark:bg-[#252529] hover:bg-[#EFEFEF] dark:hover:bg-[#2E2E33] flex items-center gap-3 cursor-pointer"
                  >
                    <ResilientImage
                      src={rel.imageUrl}
                      alt={rel.imageAlt[language]}
                      className="w-16 h-14 rounded object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#AE0011] dark:text-[#FFB4AB] truncate">
                        {rel.locationLabel[language]}
                      </p>
                      <p className="text-[13px] font-bold text-[#222222] dark:text-[#F2F2F4] line-clamp-2 leading-snug">
                        {rel.title[language]}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
