import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { DISTRICTS } from '../../data/locations';
import {
  deleteArticleById,
  fetchDeskArticles,
  fetchReporters,
  FirestoreArticleRecord,
  publishOrDraftArticle,
  registerReporterAccount,
  ReporterRecord,
  toggleReporterStatus,
  updateArticleStatus,
  UserRole,
} from '../../lib/firebase';
import { CategoryId, Language } from '../../types/news';

interface NewsroomDeskModalProps {
  isOpen: boolean;
  language: Language;
  user: User | null;
  role: UserRole;
  onClose: () => void;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onArticlesMutated: () => Promise<void>;
  onNotify: (msg: string) => void;
}

const DEFAULT_STORY_IMAGE =
  '/src/assets/images/news_dwarka_coast_1797177874993.jpg';

export const NewsroomDeskModal: React.FC<NewsroomDeskModalProps> = ({
  isOpen,
  language,
  user,
  role,
  onClose,
  onSignIn,
  onSignOut,
  onArticlesMutated,
  onNotify,
}) => {
  const [activePanel, setActivePanel] = useState<'compose' | 'queue' | 'reporters'>('compose');
  const [deskArticles, setDeskArticles] = useState<FirestoreArticleRecord[]>([]);
  const [reporters, setReporters] = useState<ReporterRecord[]>([]);
  const [loading, setLoading] = useState(false);

  // Compose state
  const [districtId, setDistrictId] = useState('porbandar');
  const [talukaId, setTalukaId] = useState('porbandar_t');
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>('gujarat');
  const [isBreaking, setIsBreaking] = useState(false);
  const [titleGu, setTitleGu] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [summaryGu, setSummaryGu] = useState('');
  const [bodyGu, setBodyGu] = useState('');
  const [imageUrl, setImageUrl] = useState(DEFAULT_STORY_IMAGE);
  const [submitting, setSubmitting] = useState(false);

  // Admin add reporter state
  const [newRepUid, setNewRepUid] = useState('');
  const [newRepName, setNewRepName] = useState('');
  const [newRepDistrict, setNewRepDistrict] = useState('porbandar');

  const selectedDistrictObj =
    DISTRICTS.find((d) => d.id === districtId) ?? DISTRICTS[1];

  const loadDeskData = async () => {
    if (!user || (role !== 'admin' && role !== 'reporter')) return;
    setLoading(true);
    try {
      const arts = await fetchDeskArticles(role, user.uid);
      setDeskArticles(arts);
      if (role === 'admin') {
        const reps = await fetchReporters();
        setReporters(reps);
      }
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to load desk data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && user && (role === 'admin' || role === 'reporter')) {
      void loadDeskData();
    }
  }, [isOpen, user, role]);

  if (!isOpen) return null;

  const handleComposeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    try {
      const fallbackHi = titleHi.trim() || titleGu.trim();
      const fallbackEn = titleEn.trim() || titleGu.trim();
      const sum = summaryGu.trim();
      const body = bodyGu.trim();
      await publishOrDraftArticle({
        districtId,
        talukaId,
        category,
        status: role === 'admin' ? 'published' : 'draft',
        isBreaking: role === 'admin' ? isBreaking : false,
        titleGu: titleGu.trim(),
        titleHi: fallbackHi,
        titleEn: fallbackEn,
        summaryGu: sum,
        summaryHi: sum,
        summaryEn: sum,
        bodyGu: body,
        bodyHi: body,
        bodyEn: body,
        imageUrl: imageUrl.trim() || DEFAULT_STORY_IMAGE,
        reporterName: user.displayName || 'Fivestar Desk',
      });
      setTitleGu('');
      setTitleHi('');
      setTitleEn('');
      setSummaryGu('');
      setBodyGu('');
      setIsBreaking(false);
      await loadDeskData();
      await onArticlesMutated();
      onNotify(
        role === 'admin'
          ? 'Story published live to Fivestar News'
          : 'Draft submitted for Admin approval'
      );
      setActivePanel('queue');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to save article');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddReporter = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await registerReporterAccount({
        uid: newRepUid,
        displayName: newRepName,
        districtId: newRepDistrict,
      });
      setNewRepUid('');
      setNewRepName('');
      await loadDeskData();
      onNotify('Reporter account approved');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Could not add reporter');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-t-2xl sm:rounded-2xl border border-[#E0E0E0] dark:border-[#38383E] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3.5 border-b border-[#E0E0E0] dark:border-[#38383E] flex items-center justify-between gap-3">
          <div>
            <h2 className="font-headline text-[17px] font-bold text-[#222222] dark:text-[#F2F2F4]">
              Fivestar Admin & Reporter Desk
            </h2>
            {user && (
              <p className="text-[12px] text-[#555555] dark:text-[#B8B8C0]">
                {user.email} • Role: <strong className="uppercase text-[#D71920] dark:text-[#FFB4AB]">{role}</strong>
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="px-3 py-1.5 rounded-lg border border-[#E0E0E0] dark:border-[#38383E] text-[12px] font-bold text-[#222222] dark:text-[#F2F2F4] cursor-pointer"
              >
                Sign out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-8 h-8 rounded-full hover:bg-[#EFEFEF] dark:hover:bg-[#252529] flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-4 sm:p-5 flex flex-col gap-4">
          {!user ? (
            <div className="py-6 text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-[36px] text-[#D71920]" aria-hidden="true">
                admin_panel_settings
              </span>
              <h3 className="text-[16px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                Editorial Sign-In Required
              </h3>
              <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0] max-w-md">
                Sign in with your Google account to access Admin publishing, Reporter draft filing, or sync bookmarks across devices.
              </p>
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="px-5 py-2.5 rounded-lg bg-[#D71920] hover:bg-[#AE0011] text-white text-[13px] font-bold cursor-pointer"
              >
                Sign in with Google
              </button>
            </div>
          ) : role === 'reader' ? (
            <div className="py-5 flex flex-col gap-3 bg-[#F7F7F8] dark:bg-[#252529] rounded-xl p-4">
              <h3 className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                Signed in as Reader
              </h3>
              <p className="text-[13px] text-[#555555] dark:text-[#B8B8C0]">
                Your account does not have Reporter or Admin permissions yet. Share your User ID below with the Fivestar News Administrator to activate your Reporter Desk access.
              </p>
              <div className="p-3 rounded-lg bg-[#FFFFFF] dark:bg-[#1B1B1E] border border-[#E0E0E0] dark:border-[#38383E] font-mono text-[12px] break-all">
                UID: {user.uid}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-1 p-1 bg-[#EFEFEF] dark:bg-[#252529] rounded-lg">
                <button
                  type="button"
                  onClick={() => setActivePanel('compose')}
                  className={`flex-1 py-2 rounded-md text-[12px] font-bold cursor-pointer ${
                    activePanel === 'compose'
                      ? 'bg-[#FFFFFF] dark:bg-[#1B1B1E] text-[#222222] dark:text-[#F2F2F4] shadow-xs'
                      : 'text-[#555555] dark:text-[#B8B8C0]'
                  }`}
                >
                  {role === 'admin' ? 'Publish Story' : 'File Draft'}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePanel('queue')}
                  className={`flex-1 py-2 rounded-md text-[12px] font-bold cursor-pointer ${
                    activePanel === 'queue'
                      ? 'bg-[#FFFFFF] dark:bg-[#1B1B1E] text-[#222222] dark:text-[#F2F2F4] shadow-xs'
                      : 'text-[#555555] dark:text-[#B8B8C0]'
                  }`}
                >
                  Articles ({deskArticles.length})
                </button>
                {role === 'admin' && (
                  <button
                    type="button"
                    onClick={() => setActivePanel('reporters')}
                    className={`flex-1 py-2 rounded-md text-[12px] font-bold cursor-pointer ${
                      activePanel === 'reporters'
                        ? 'bg-[#FFFFFF] dark:bg-[#1B1B1E] text-[#222222] dark:text-[#F2F2F4] shadow-xs'
                        : 'text-[#555555] dark:text-[#B8B8C0]'
                    }`}
                  >
                    Reporters ({reporters.length})
                  </button>
                )}
              </div>

              {activePanel === 'compose' && (
                <form onSubmit={handleComposeSubmit} className="flex flex-col gap-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <label className="flex flex-col gap-1">
                      <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">District</span>
                      <select
                        value={districtId}
                        onChange={(e) => {
                          const next = e.target.value;
                          setDistrictId(next);
                          const found = DISTRICTS.find((d) => d.id === next);
                          setTalukaId(found?.talukas[1]?.id ?? 'all');
                        }}
                        className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-2.5 py-2 text-[13px]"
                      >
                        {DISTRICTS.filter((d) => d.id !== 'all').map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.label[language]}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">Taluka</span>
                      <select
                        value={talukaId}
                        onChange={(e) => setTalukaId(e.target.value)}
                        className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-2.5 py-2 text-[13px]"
                      >
                        {selectedDistrictObj.talukas.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label[language]}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">Category</span>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as Exclude<CategoryId, 'all'>)}
                        className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-2.5 py-2 text-[13px]"
                      >
                        <option value="gujarat">Gujarat</option>
                        <option value="politics">Politics</option>
                        <option value="agri">Agriculture</option>
                        <option value="sports">Sports</option>
                        <option value="business">Business</option>
                      </select>
                    </label>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">Headline (Gujarati)</span>
                    <input
                      required
                      minLength={4}
                      maxLength={240}
                      value={titleGu}
                      onChange={(e) => setTitleGu(e.target.value)}
                      className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px]"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label className="flex flex-col gap-1">
                      <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">Headline (Hindi)</span>
                      <input
                        maxLength={240}
                        value={titleHi}
                        onChange={(e) => setTitleHi(e.target.value)}
                        placeholder="Optional (defaults to Gujarati)"
                        className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px]"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">Headline (English)</span>
                      <input
                        maxLength={240}
                        value={titleEn}
                        onChange={(e) => setTitleEn(e.target.value)}
                        placeholder="Optional (defaults to Gujarati)"
                        className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px]"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">Summary</span>
                    <textarea
                      required
                      minLength={4}
                      maxLength={600}
                      rows={2}
                      value={summaryGu}
                      onChange={(e) => setSummaryGu(e.target.value)}
                      className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px]"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">Full Report Body</span>
                    <textarea
                      required
                      minLength={10}
                      maxLength={5000}
                      rows={4}
                      value={bodyGu}
                      onChange={(e) => setBodyGu(e.target.value)}
                      className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px]"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] font-bold text-[#555555] dark:text-[#B8B8C0]">Image URL</span>
                    <input
                      required
                      minLength={5}
                      maxLength={1000}
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[13px]"
                    />
                  </label>

                  {role === 'admin' && (
                    <label className="inline-flex items-center gap-2 text-[13px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                      <input
                        type="checkbox"
                        checked={isBreaking}
                        onChange={(e) => setIsBreaking(e.target.checked)}
                        className="accent-[#D71920]"
                      />
                      <span>Mark as Breaking News</span>
                    </label>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#D71920] hover:bg-[#AE0011] disabled:opacity-60 text-white text-[13px] font-bold cursor-pointer"
                  >
                    {submitting
                      ? 'Saving...'
                      : role === 'admin'
                        ? 'Publish Immediately'
                        : 'Submit Draft for Review'}
                  </button>
                </form>
              )}

              {activePanel === 'queue' && (
                <div className="flex flex-col gap-2.5">
                  {loading ? (
                    <p className="text-[13px] text-[#555555] py-6 text-center">Loading articles...</p>
                  ) : deskArticles.length === 0 ? (
                    <p className="text-[13px] text-[#555555] py-6 text-center">No Firestore articles yet.</p>
                  ) : (
                    deskArticles.map((art) => (
                      <div
                        key={art.id}
                        className="p-3 rounded-xl border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] flex flex-col gap-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-bold uppercase text-[#AE0011] dark:text-[#FFB4AB]">
                              {art.districtId} • {art.status}
                            </p>
                            <p className="text-[14px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                              {art.titleGu}
                            </p>
                          </div>
                          {role === 'admin' && (
                            <div className="flex items-center gap-1.5 shrink-0">
                              {art.status !== 'published' && (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await updateArticleStatus(art.id, 'published');
                                    await loadDeskData();
                                    await onArticlesMutated();
                                    onNotify('Article published');
                                  }}
                                  className="px-2.5 py-1 rounded bg-[#15803D] text-white text-[11px] font-bold cursor-pointer"
                                >
                                  Publish
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={async () => {
                                  await deleteArticleById(art.id);
                                  await loadDeskData();
                                  await onArticlesMutated();
                                  onNotify('Article deleted');
                                }}
                                className="px-2.5 py-1 rounded bg-[#D71920] text-white text-[11px] font-bold cursor-pointer"
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activePanel === 'reporters' && role === 'admin' && (
                <div className="flex flex-col gap-4">
                  <form onSubmit={handleAddReporter} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      required
                      placeholder="Firebase User UID"
                      value={newRepUid}
                      onChange={(e) => setNewRepUid(e.target.value)}
                      className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[12px]"
                    />
                    <input
                      required
                      placeholder="Reporter Name"
                      value={newRepName}
                      onChange={(e) => setNewRepName(e.target.value)}
                      className="rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-3 py-2 text-[12px]"
                    />
                    <div className="flex gap-2">
                      <select
                        value={newRepDistrict}
                        onChange={(e) => setNewRepDistrict(e.target.value)}
                        className="flex-1 rounded-lg border border-[#E0E0E0] dark:border-[#38383E] bg-[#F7F7F8] dark:bg-[#252529] px-2 py-2 text-[12px]"
                      >
                        {DISTRICTS.filter((d) => d.id !== 'all').map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.label[language]}
                          </option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-3 py-2 rounded-lg bg-[#D71920] text-white text-[12px] font-bold cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  </form>

                  <div className="divide-y divide-[#E0E0E0] dark:divide-[#38383E]">
                    {reporters.map((rep) => (
                      <div key={rep.uid} className="py-2.5 flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[13px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                            {rep.displayName} ({rep.districtId})
                          </p>
                          <p className="text-[11px] font-mono text-[#767676]">{rep.uid}</p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await toggleReporterStatus(
                              rep.uid,
                              rep.status === 'active' ? 'suspended' : 'active'
                            );
                            await loadDeskData();
                          }}
                          className={`px-3 py-1 rounded text-[11px] font-bold cursor-pointer ${
                            rep.status === 'active'
                              ? 'bg-[#FFE9E6] text-[#AE0011]'
                              : 'bg-[#EFEFEF] text-[#222222]'
                          }`}
                        >
                          {rep.status === 'active' ? 'Suspend' : 'Activate'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
