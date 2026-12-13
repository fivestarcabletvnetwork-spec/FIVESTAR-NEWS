export type Language = 'gu' | 'hi' | 'en';

export type NavTab = 'home' | 'news' | 'videos' | 'livetv' | 'more';

export type CategoryId = 'all' | 'gujarat' | 'politics' | 'agri' | 'sports' | 'business';

export type TextSize = 'sm' | 'md' | 'lg';

export type LocalizedText = Record<Language, string>;

export interface Taluka {
  id: string;
  label: LocalizedText;
}

export interface District {
  id: string;
  label: LocalizedText;
  talukas: Taluka[];
}

export interface NewsArticle {
  id: string;
  districtId: string;
  talukaId: string;
  category: Exclude<CategoryId, 'all'>;
  isFeatured?: boolean;
  isBreaking?: boolean;
  publishedMinutesAgo: number;
  viewsCount: number;
  viewsLabel: LocalizedText;
  timeLabel: LocalizedText;
  locationLabel: LocalizedText;
  badgeLabel?: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  body: Record<Language, string[]>;
  reporter: LocalizedText;
  readTime: LocalizedText;
  imageUrl: string;
  imageAlt: LocalizedText;
}

export interface VideoReport {
  id: string;
  districtId: string;
  category: Exclude<CategoryId, 'all'>;
  duration: string;
  viewsLabel: LocalizedText;
  timeLabel: LocalizedText;
  locationLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  reporter: LocalizedText;
  thumbnailUrl: string;
  chapters: { time: string; label: LocalizedText }[];
}

export interface LiveChannel {
  id: string;
  name: LocalizedText;
  programTitle: LocalizedText;
  anchor: LocalizedText;
  viewers: string;
  languageTag: string;
  posterUrl: string;
  schedule: {
    time: string;
    title: LocalizedText;
    isCurrent?: boolean;
  }[];
}

export interface SponsoredAd {
  id: string;
  districtId: string;
  sponsorTag: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  ctaLabel: LocalizedText;
  whatsappUrl: string;
  imageUrl: string;
  imageAlt: string;
}

export interface NotificationItem {
  id: string;
  articleId: string;
  timeLabel: LocalizedText;
  locationLabel: LocalizedText;
  title: LocalizedText;
  isBreaking?: boolean;
}

export interface CitizenTip {
  id: string;
  name: string;
  districtId: string;
  headline: string;
  details: string;
  submittedAt: string;
}
