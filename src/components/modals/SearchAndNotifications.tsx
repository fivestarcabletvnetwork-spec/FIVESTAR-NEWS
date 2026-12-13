import React, { useMemo, useState } from 'react';
import { UI_STRINGS } from '../../data/i18n';
import { DISTRICTS } from '../../data/locations';
import { Language, NewsArticle, NotificationItem } from '../../types/news';
import { ResilientImage } from '../ResilientImage';

interface SearchModalProps {
  isOpen: boolean;
  language: Language;
  articles: NewsArticle[];
  onClose: () => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  language,
  articles,
  onClose,
  onSelectArticle,
}) => {
  const strings = UI_STRINGS[language];
  const [queryText, setQueryText] = useState('');

  const results = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (!q) return articles.slice(0, 5);
    return articles.filter(
      (a) =>
        a.title[language].toLowerCase().includes(q) ||
        a.summary[language].toLowerCase().includes(q) ||
        a.locationLabel[language].toLowerCase().includes(q) ||
        a.title.en.toLowerCase().includes(q)
    );
  }, [articles, language, queryText]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 pt-12"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-2xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-3.5 border-b border-[#E0E0E0] dark:border-[#38383E] flex items-center gap-2.5">
          <span className="material-symbols-outlined text-[20px] text-[#767676]" aria-hidden="true">
            search
          </span>
          <input
            type="search"
            autoFocus
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder={strings.searchPlaceholder}
            className="flex-1 bg-transparent text-[14px] text-[#222222] dark:text-[#F2F2F4] placeholder-[#767676] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.close}
            className="w-8 h-8 rounded-full hover:bg-[#EFEFEF] dark:hover:bg-[#252529] flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="overflow-y-auto p-3 flex flex-col gap-2">
          {results.length === 0 ? (
            <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0] py-8 text-center">
              {strings.noResults}
            </p>
          ) : (
            results.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => {
                  onSelectArticle(art);
                  onClose();
                }}
                className="w-full text-left p-2.5 rounded-xl hover:bg-[#F7F7F8] dark:hover:bg-[#252529] flex items-center gap-3 cursor-pointer"
              >
                <ResilientImage
                  src={art.imageUrl}
                  alt={art.imageAlt[language]}
                  className="w-16 h-14 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold text-[#AE0011] dark:text-[#FFB4AB]">
                    {art.locationLabel[language]}
                  </p>
                  <p className="text-[13px] font-bold text-[#222222] dark:text-[#F2F2F4] line-clamp-2">
                    {art.title[language]}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

interface NotificationsModalProps {
  isOpen: boolean;
  language: Language;
  notifications: NotificationItem[];
  readIds: string[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onSelectNotification: (notif: NotificationItem) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  language,
  notifications,
  readIds,
  onClose,
  onMarkAllRead,
  onSelectNotification,
}) => {
  const strings = UI_STRINGS[language];
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-t-2xl sm:rounded-2xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3.5 border-b border-[#E0E0E0] dark:border-[#38383E] flex items-center justify-between gap-2">
          <h2 className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4]">
            {strings.notificationsTitle}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-[12px] font-bold text-[#AE0011] dark:text-[#FFB4AB] hover:underline cursor-pointer"
            >
              {strings.markAllRead}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={strings.close}
              className="w-8 h-8 rounded-full hover:bg-[#EFEFEF] dark:hover:bg-[#252529] flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="overflow-y-auto divide-y divide-[#E0E0E0] dark:divide-[#38383E]">
          {notifications.map((n) => {
            const isUnread = !readIds.includes(n.id);
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  onSelectNotification(n);
                  onClose();
                }}
                className={`w-full text-left p-4 flex flex-col gap-1 cursor-pointer hover:bg-[#F7F7F8] dark:hover:bg-[#252529] ${
                  isUnread ? 'bg-[#FFE9E6]/40 dark:bg-[#252529]/60' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#D71920] dark:text-[#FFB4AB]">
                    {n.locationLabel[language]}
                  </span>
                  <span className="text-[11px] text-[#767676] dark:text-[#8E8E96] tabular-nums">
                    {n.timeLabel[language]}
                  </span>
                </div>
                <p className="text-[13px] font-bold text-[#222222] dark:text-[#F2F2F4] leading-snug">
                  {n.title[language]}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface FormModalProps {
  mode: 'tip' | 'ad' | null;
  language: Language;
  defaultDistrict: string;
  isSignedIn: boolean;
  onSignIn: () => Promise<void>;
  onClose: () => void;
  onSubmitTip: (data: { name: string; districtId: string; headline: string; details: string }) => Promise<void>;
  onSubmitAd: (data: { businessName: string; phone: string; districtId: string; message: string }) => Promise<void>;
}

export const FormModal: React.FC<FormModalProps> = ({
  mode,
  language,
  defaultDistrict,
  isSignedIn,
  onSignIn,
  onClose,
  onSubmitTip,
  onSubmitAd,
}) => {
  const strings = UI_STRINGS[language];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [districtId, setDistrictId] = useState(
    defaultDistrict === 'all' ? 'porbandar' : defaultDistrict
  );
  const [headline, setHeadline] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!mode) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === 'tip') {
        await onSubmitTip({ name, districtId, headline, details });
      } else {
        await onSubmitAd({ businessName: name, phone, districtId, message: details });
      }
      setName('');
      setPhone('');
      setHeadline('');
      setDetails('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-t-2xl sm:rounded-2xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3.5 border-b border-[#E0E0E0] dark:border-[#38383E] flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4]">
            {mode === 'tip' ? strings.citizenReporterTitle : strings.adModalTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={strings.close}
            className="w-8 h-8 rounded-full hover:bg-[#EFEFEF] dark:hover:bg-[#252529] flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {!isSignedIn ? (
          <div className="p-5 flex flex-col gap-3 text-center">
            <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0]">
              Sign in with Google to send verified submissions directly to the Fivestar News Firestore desk.
            </p>
            <button
              type="button"
              onClick={() => void onSignIn()}
              className="w-full py-2.5 px-4 rounded-lg bg-[#D71920] hover:bg-[#AE0011] text-white text-[13px] font-bold cursor-pointer"
            >
              Sign in with Google
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-bold text-[#555555] dark:text-[#B8B8C0]">
                {mode === 'tip' ? strings.yourName : strings.businessName}
              </span>
              <input
                required
                minLength={2}
                maxLength={mode === 'tip' ? 80 : 120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px] text-[#222222] dark:text-[#F2F2F4]"
              />
            </label>

            {mode === 'ad' && (
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-bold text-[#555555] dark:text-[#B8B8C0]">
                  {strings.phoneNumber}
                </span>
                <input
                  required
                  minLength={7}
                  maxLength={20}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px] text-[#222222] dark:text-[#F2F2F4]"
                />
              </label>
            )}

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-bold text-[#555555] dark:text-[#B8B8C0]">
                {strings.districtLabel}
              </span>
              <select
                value={districtId}
                onChange={(e) => setDistrictId(e.target.value)}
                className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px] text-[#222222] dark:text-[#F2F2F4]"
              >
                {DISTRICTS.filter((d) => d.id !== 'all').map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label[language]}
                  </option>
                ))}
              </select>
            </label>

            {mode === 'tip' && (
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-bold text-[#555555] dark:text-[#B8B8C0]">
                  {strings.storyHeadline}
                </span>
                <input
                  required
                  minLength={4}
                  maxLength={200}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px] text-[#222222] dark:text-[#F2F2F4]"
                />
              </label>
            )}

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-bold text-[#555555] dark:text-[#B8B8C0]">
                {mode === 'tip' ? strings.storyDetails : strings.adMessage}
              </span>
              <textarea
                required
                minLength={mode === 'tip' ? 10 : 5}
                maxLength={mode === 'tip' ? 2000 : 1000}
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px] text-[#222222] dark:text-[#F2F2F4]"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-lg bg-[#D71920] hover:bg-[#AE0011] disabled:opacity-60 text-white text-[13px] font-bold cursor-pointer"
            >
              {submitting
                ? '...'
                : mode === 'tip'
                  ? strings.sendReport
                  : strings.sendInquiry}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
