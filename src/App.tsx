import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { BottomNav } from './components/BottomNav';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { OfflineIndicator } from './components/PWAInstallButton';
import { ArticleModal } from './components/modals/ArticleModal';
import { NewsroomDeskModal } from './components/modals/NewsroomDeskModal';
import {
  FormModal,
  NotificationsModal,
  SearchModal,
} from './components/modals/SearchAndNotifications';
import { VideoModal } from './components/modals/VideoModal';
import { HomeView } from './components/views/HomeView';
import { LiveTvView } from './components/views/LiveTvView';
import { MoreView } from './components/views/MoreView';
import { NewsView } from './components/views/NewsView';
import { VideosView } from './components/views/VideosView';
import { UI_STRINGS } from './data/i18n';
import { INITIAL_NOTIFICATIONS, NEWS_ARTICLES } from './data/newsData';
import {
  auth,
  fetchPublishedArticles,
  fetchUserBookmarks,
  mapRecordToNewsArticle,
  resolveUserRole,
  saveAdInquiryToFirestore,
  saveCitizenTipToFirestore,
  signInWithGoogleAccount,
  signOutAccount,
  syncUserBookmark,
  UserRole,
} from './lib/firebase';
import {
  CategoryId,
  CitizenTip,
  Language,
  NavTab,
  NewsArticle,
  NotificationItem,
  TextSize,
  VideoReport,
} from './types/news';

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function FivestarNewsApp() {
  const [language, setLanguage] = useState<Language>(() =>
    loadStorage<Language>('fivestar_lang', 'gu')
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    loadStorage<'light' | 'dark'>('fivestar_theme', 'light')
  );
  const [textSize, setTextSize] = useState<TextSize>(() =>
    loadStorage<TextSize>('fivestar_text_size', 'md')
  );
  const [defaultDistrict, setDefaultDistrict] = useState<string>(() =>
    loadStorage<string>('fivestar_district', 'porbandar')
  );

  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedDistrict, setSelectedDistrict] = useState<string>(defaultDistrict);
  const [selectedTaluka, setSelectedTaluka] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');

  const [cloudArticles, setCloudArticles] = useState<NewsArticle[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadStorage<string[]>('fivestar_bookmarks', [])
  );
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>(() =>
    loadStorage<string[]>('fivestar_read_notifs', [])
  );
  const [submittedTips, setSubmittedTips] = useState<CitizenTip[]>(() =>
    loadStorage<CitizenTip[]>('fivestar_tips', [])
  );

  // Firebase Auth state
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>('reader');

  // Modals & Toast
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoReport | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isDeskOpen, setIsDeskOpen] = useState(false);
  const [formModalMode, setFormModalMode] = useState<'tip' | 'ad' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const strings = UI_STRINGS[language];

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem('fivestar_lang', JSON.stringify(language));
  }, [language]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('fivestar_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('fivestar_text_size', JSON.stringify(textSize));
  }, [textSize]);

  useEffect(() => {
    window.localStorage.setItem('fivestar_district', JSON.stringify(defaultDistrict));
  }, [defaultDistrict]);

  useEffect(() => {
    window.localStorage.setItem('fivestar_bookmarks', JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  useEffect(() => {
    window.localStorage.setItem('fivestar_read_notifs', JSON.stringify(readNotificationIds));
  }, [readNotificationIds]);

  useEffect(() => {
    window.localStorage.setItem('fivestar_tips', JSON.stringify(submittedTips));
  }, [submittedTips]);

  const loadCloudArticles = useCallback(async () => {
    try {
      const records = await fetchPublishedArticles();
      setCloudArticles(records.map(mapRecordToNewsArticle));
    } catch {
      // Fall back gracefully to bundled regional edition if Firestore has no docs yet
    }
  }, []);

  useEffect(() => {
    void loadCloudArticles();
  }, [loadCloudArticles]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      const nextRole = await resolveUserRole(nextUser);
      setRole(nextRole);
      if (nextUser) {
        try {
          const remoteBookmarks = await fetchUserBookmarks(nextUser.uid);
          if (remoteBookmarks.length > 0) {
            setBookmarkedIds((prev) => Array.from(new Set([...prev, ...remoteBookmarks])));
          }
        } catch {
          // Ignore bookmark fetch error on first login
        }
      }
    });
    return unsubscribe;
  }, []);

  const allArticles = useMemo(
    () => [...cloudArticles, ...NEWS_ARTICLES],
    [cloudArticles]
  );

  const { filteredArticles, isFallbackRegion } = useMemo(() => {
    const byCategory = allArticles.filter(
      (a) => selectedCategory === 'all' || a.category === selectedCategory
    );

    if (selectedDistrict === 'all') {
      return { filteredArticles: byCategory, isFallbackRegion: false };
    }

    const matchingDistrict = byCategory.filter((a) => {
      const distMatch = a.districtId === selectedDistrict;
      const talMatch = selectedTaluka === 'all' || a.talukaId === selectedTaluka;
      return distMatch && talMatch;
    });

    if (matchingDistrict.length > 0) {
      const rest = byCategory.filter(
        (a) => !matchingDistrict.some((m) => m.id === a.id)
      );
      return {
        filteredArticles: [...matchingDistrict, ...rest],
        isFallbackRegion: false,
      };
    }

    return { filteredArticles: byCategory, isFallbackRegion: true };
  }, [allArticles, selectedCategory, selectedDistrict, selectedTaluka]);

  const unreadCount = useMemo(
    () => INITIAL_NOTIFICATIONS.filter((n) => !readNotificationIds.includes(n.id)).length,
    [readNotificationIds]
  );

  const bookmarkedArticles = useMemo(
    () => allArticles.filter((a) => bookmarkedIds.includes(a.id)),
    [allArticles, bookmarkedIds]
  );

  const handleDistrictChange = (nextDistrict: string) => {
    setSelectedDistrict(nextDistrict);
    setSelectedTaluka('all');
  };

  const handleResetLocation = () => {
    setSelectedDistrict('all');
    setSelectedTaluka('all');
  };

  const handleToggleBookmark = async (articleId: string) => {
    const willSave = !bookmarkedIds.includes(articleId);
    setBookmarkedIds((prev) =>
      willSave ? [...prev, articleId] : prev.filter((id) => id !== articleId)
    );
    showToast(willSave ? strings.saved : strings.save);
    if (user && user.emailVerified) {
      try {
        await syncUserBookmark(user.uid, articleId, willSave);
      } catch {
        // Local state already updated
      }
    }
  };

  const handleShareText = async (title: string) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${title} — Fivestar News`);
      }
    } catch {
      // Clipboard blocked in sandboxed iframe
    }
    showToast(strings.copiedToast);
  };

  const handleSelectNotification = (notif: NotificationItem) => {
    setReadNotificationIds((prev) =>
      prev.includes(notif.id) ? prev : [...prev, notif.id]
    );
    const found = allArticles.find((a) => a.id === notif.articleId);
    if (found) setActiveArticle(found);
  };

  const handleSignIn = async () => {
    try {
      await signInWithGoogleAccount();
      showToast('Signed in with Google');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Sign-in cancelled');
    }
  };

  const handleSignOut = async () => {
    await signOutAccount();
    showToast('Signed out');
  };

  const handleSubmitTip = async (data: {
    name: string;
    districtId: string;
    headline: string;
    details: string;
  }) => {
    await saveCitizenTipToFirestore({
      senderName: data.name,
      districtId: data.districtId,
      headline: data.headline,
      details: data.details,
    });
    const newTip: CitizenTip = {
      id: `tip_${Date.now()}`,
      name: data.name,
      districtId: data.districtId,
      headline: data.headline,
      details: data.details,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setSubmittedTips((prev) => [newTip, ...prev]);
    showToast(strings.tipSubmitted);
  };

  const handleSubmitAd = async (data: {
    businessName: string;
    phone: string;
    districtId: string;
    message: string;
  }) => {
    await saveAdInquiryToFirestore(data);
    showToast(strings.adSubmitted);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] dark:bg-[#141416] text-[#222222] dark:text-[#F2F2F4] flex flex-col">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        unreadCount={unreadCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onBreakingClick={() => {
          const breaking = allArticles.find((a) => a.isBreaking) ?? allArticles[0];
          if (breaking) setActiveArticle(breaking);
        }}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 lg:px-6 pt-3.5 lg:pt-6 pb-20 lg:pb-12">
        {activeTab === 'home' && (
          <HomeView
            language={language}
            selectedDistrict={selectedDistrict}
            selectedTaluka={selectedTaluka}
            selectedCategory={selectedCategory}
            articles={filteredArticles}
            isFallbackRegion={isFallbackRegion}
            bookmarkedIds={bookmarkedIds}
            onDistrictChange={handleDistrictChange}
            onTalukaChange={setSelectedTaluka}
            onResetLocation={handleResetLocation}
            onCategoryChange={setSelectedCategory}
            onSelectArticle={setActiveArticle}
            onShareArticle={(a) => void handleShareText(a.title[language])}
            onToggleBookmark={(id) => void handleToggleBookmark(id)}
            onViewAllNews={() => setActiveTab('news')}
            onGoLiveTv={() => setActiveTab('livetv')}
            onOpenAdInquiry={() => setFormModalMode('ad')}
          />
        )}

        {activeTab === 'news' && (
          <NewsView
            language={language}
            selectedDistrict={selectedDistrict}
            selectedTaluka={selectedTaluka}
            selectedCategory={selectedCategory}
            articles={filteredArticles}
            bookmarkedIds={bookmarkedIds}
            onDistrictChange={handleDistrictChange}
            onTalukaChange={setSelectedTaluka}
            onResetLocation={handleResetLocation}
            onCategoryChange={setSelectedCategory}
            onSelectArticle={setActiveArticle}
            onToggleBookmark={(id) => void handleToggleBookmark(id)}
            onShareArticle={(a) => void handleShareText(a.title[language])}
          />
        )}

        {activeTab === 'videos' && (
          <VideosView
            language={language}
            selectedDistrict={selectedDistrict}
            onSelectVideo={setActiveVideo}
          />
        )}

        {activeTab === 'livetv' && (
          <LiveTvView
            language={language}
            onShareChannel={(title) => void handleShareText(title)}
          />
        )}

        {activeTab === 'more' && (
          <MoreView
            language={language}
            theme={theme}
            textSize={textSize}
            defaultDistrict={defaultDistrict}
            bookmarkedArticles={bookmarkedArticles}
            submittedTips={submittedTips}
            userEmail={user?.email ?? null}
            userRole={role}
            onLanguageChange={setLanguage}
            onThemeChange={setTheme}
            onTextSizeChange={setTextSize}
            onDefaultDistrictChange={(dist) => {
              setDefaultDistrict(dist);
              setSelectedDistrict(dist);
              setSelectedTaluka('all');
            }}
            onSelectArticle={setActiveArticle}
            onToggleBookmark={(id) => void handleToggleBookmark(id)}
            onOpenTipModal={() => setFormModalMode('tip')}
            onOpenAdInquiry={() => setFormModalMode('ad')}
            onOpenNewsroomDesk={() => setIsDeskOpen(true)}
          />
        )}
      </main>

      <BottomNav
        language={language}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <ArticleModal
        article={activeArticle}
        relatedArticles={allArticles.filter((a) => a.id !== activeArticle?.id)}
        language={language}
        textSize={textSize}
        isBookmarked={activeArticle ? bookmarkedIds.includes(activeArticle.id) : false}
        onClose={() => setActiveArticle(null)}
        onSelectArticle={setActiveArticle}
        onToggleBookmark={(id) => void handleToggleBookmark(id)}
        onShare={(a) => void handleShareText(a.title[language])}
      />

      <VideoModal
        video={activeVideo}
        language={language}
        onClose={() => setActiveVideo(null)}
        onShare={(title) => void handleShareText(title)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        language={language}
        articles={allArticles}
        onClose={() => setIsSearchOpen(false)}
        onSelectArticle={setActiveArticle}
      />

      <NotificationsModal
        isOpen={isNotificationsOpen}
        language={language}
        notifications={INITIAL_NOTIFICATIONS}
        readIds={readNotificationIds}
        onClose={() => setIsNotificationsOpen(false)}
        onMarkAllRead={() =>
          setReadNotificationIds(INITIAL_NOTIFICATIONS.map((n) => n.id))
        }
        onSelectNotification={handleSelectNotification}
      />

      <FormModal
        mode={formModalMode}
        language={language}
        defaultDistrict={defaultDistrict}
        isSignedIn={Boolean(user)}
        onSignIn={handleSignIn}
        onClose={() => setFormModalMode(null)}
        onSubmitTip={handleSubmitTip}
        onSubmitAd={handleSubmitAd}
      />

      <NewsroomDeskModal
        isOpen={isDeskOpen}
        language={language}
        user={user}
        role={role}
        onClose={() => setIsDeskOpen(false)}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onArticlesMutated={loadCloudArticles}
        onNotify={showToast}
      />

      <OfflineIndicator />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-16 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#222222] dark:bg-[#F2F2F4] text-white dark:text-[#222222] text-[13px] font-bold shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FivestarNewsApp />
    </ErrorBoundary>
  );
}
