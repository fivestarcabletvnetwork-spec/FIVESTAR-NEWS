import React, { useState } from 'react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/news';

interface PWAInstallButtonProps {
  language: Language;
  variant?: 'compact' | 'card';
}

const LABELS: Record<
  Language,
  {
    installBtn: string;
    cardTitle: string;
    cardDesc: string;
    modalTitle: string;
    iframeNotice: string;
    androidStep1: string;
    androidStep2: string;
    androidStep3: string;
    iosStep1: string;
    iosStep2: string;
    copyLink: string;
    linkCopied: string;
    apkNote: string;
    close: string;
  }
> = {
  gu: {
    installBtn: 'ફોનમાં ઇન્સ્ટોલ કરો',
    cardTitle: 'તમારા ફોનમાં એપ ઇન્સ્ટોલ કરો',
    cardDesc: 'હોમ સ્ક્રીન પર ફાઇવસ્ટાર ન્યૂઝ ઉમેરો અને ઓફલાઇન પણ સમાચાર વાંચો.',
    modalTitle: 'ફોનમાં ફાઇવસ્ટાર ન્યૂઝ ઇન્સ્ટોલ કરો',
    iframeNotice: 'સીધું ઇન્સ્ટોલ કરવા માટે આ લિંક તમારા ફોનના Chrome બ્રાઉઝરમાં ખોલો:',
    androidStep1: '૧. નીચેનું "લિંક કૉપી કરો" બટન દબાવો અને તમારા ફોનમાં Chrome ખોલીને લિંક પેસ્ટ કરો.',
    androidStep2: '૨. Chrome માં ઉપર જમણી બાજુ ત્રણ ટપકાં (⋮) પર ટૅપ કરો.',
    androidStep3: '૩. "Add to Home screen" અથવા "Install app" પર ટૅપ કરો — એપ ફોનમાં ઇન્સ્ટોલ થઈ જશે.',
    iosStep1: '૧. Safari બ્રાઉઝરમાં આ લિંક ખોલો અને નીચે Share બટન પર ટૅપ કરો.',
    iosStep2: '૨. નીચે સ્ક્રોલ કરીને "Add to Home Screen" પસંદ કરો.',
    copyLink: 'એપની લિંક કૉપી કરો',
    linkCopied: 'લિંક કૉપી થઈ ગઈ! હવે Chrome માં ખોલો',
    apkNote: 'APK ફાઇલ બનાવવા માટે GitHub Actions (Build Fivestar News Android APK) અથવા કમ્પ્યુટર પર flutter build apk --release ચલાવો.',
    close: 'બંધ કરો',
  },
  hi: {
    installBtn: 'फ़ोन में इंस्टॉल करें',
    cardTitle: 'अपने फ़ोन में ऐप इंस्टॉल करें',
    cardDesc: 'होम स्क्रीन पर फाइवस्टार न्यूज़ जोड़ें और ऑफ़लाइन भी समाचार पढ़ें।',
    modalTitle: 'फ़ोन में फाइवस्टार न्यूज़ कैसे इंस्टॉल करें',
    iframeNotice: 'सीधे इंस्टॉल करने के लिए यह लिंक अपने फ़ोन के Chrome ब्राउज़र में खोलें:',
    androidStep1: '1. नीचे "लिंक कॉपी करें" दबाएं और अपने फ़ोन में Google Chrome खोलकर लिंक पेस्ट करें।',
    androidStep2: '2. Chrome में ऊपर दाईं ओर तीन डॉट (⋮) पर टैप करें।',
    androidStep3: '3. "Add to Home screen" या "Install app" चुनें — ऐप आपके फ़ोन में इंस्टॉल हो जाएगा।',
    iosStep1: '1. Safari ब्राउज़र में यह लिंक खोलें और नीचे Share बटन पर टैप करें।',
    iosStep2: '2. नीचे स्क्रॉल करके "Add to Home Screen" चुनें।',
    copyLink: 'ऐप लिंक कॉपी करें',
    linkCopied: 'लिंक कॉपी हो गया! अब Chrome में खोलें',
    apkNote: 'APK फ़ाइल डाउनलोड करने के लिए प्रोजेक्ट को GitHub पर डालकर Actions से Build करें या कंप्यूटर पर flutter build apk --release चलाएं।',
    close: 'बंद करें',
  },
  en: {
    installBtn: 'Install App',
    cardTitle: 'Install Fivestar News on Phone',
    cardDesc: 'Add to your Android or iPhone home screen for instant full-screen access.',
    modalTitle: 'How to Install Fivestar News on Your Phone',
    iframeNotice: 'Open this link directly in Chrome (Android) or Safari (iPhone) to install:',
    androidStep1: '1. Tap "Copy App Link" below and open it directly in Google Chrome on your Android phone.',
    androidStep2: '2. Tap the three-dots menu (⋮) in the top-right corner of Chrome.',
    androidStep3: '3. Tap "Install app" or "Add to Home screen" — the Fivestar News icon will install on your phone.',
    iosStep1: '1. Open the copied link in Safari on iPhone and tap the Share button.',
    iosStep2: '2. Scroll down and tap "Add to Home Screen".',
    copyLink: 'Copy App Link',
    linkCopied: 'Link copied! Paste it into Chrome on your phone',
    apkNote: 'To generate a standalone .apk file, push this project to GitHub Actions or run flutter build apk --release on a PC/Mac.',
    close: 'Close',
  },
};

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  language,
  variant = 'compact',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = LABELS[language];

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (!ok) setShowGuide(true);
    } else {
      setShowGuide(true);
    }
  };

  const handleCopyUrl = async () => {
    const url = window.location.origin;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <>
      {variant === 'card' ? (
        <section className="bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-[15px] font-bold text-[#222222] dark:text-[#F2F2F4]">
              {copy.cardTitle}
            </h2>
            <p className="text-[12px] text-[#555555] dark:text-[#B8B8C0] mt-0.5">
              {copy.cardDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleClick()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D71920] hover:bg-[#AE0011] text-white text-[12px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              download
            </span>
            <span>{copy.installBtn}</span>
          </button>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => void handleClick()}
          aria-label={copy.installBtn}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-full bg-[#FFE9E6] dark:bg-[#252529] text-[#AE0011] dark:text-[#FFB4AB] hover:bg-[#FFDAD6] dark:hover:bg-[#2E2E33] text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
            install_mobile
          </span>
          <span className="hidden sm:inline">{copy.installBtn}</span>
        </button>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-t-2xl sm:rounded-2xl border border-[#E0E0E0] dark:border-[#38383E] p-5 flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-headline text-[17px] font-bold text-[#222222] dark:text-[#F2F2F4]">
                {copy.modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={copy.close}
                className="w-8 h-8 rounded-full hover:bg-[#EFEFEF] dark:hover:bg-[#252529] flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="text-[12px] font-bold text-[#AE0011] dark:text-[#FFB4AB]">
              {copy.iframeNotice}
            </p>

            <div className="text-[13px] text-[#222222] dark:text-[#F2F2F4] flex flex-col gap-2 leading-relaxed">
              {isIOS ? (
                <>
                  <p>{copy.iosStep1}</p>
                  <p>{copy.iosStep2}</p>
                </>
              ) : (
                <>
                  <p>{copy.androidStep1}</p>
                  <p>{copy.androidStep2}</p>
                  <p>{copy.androidStep3}</p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => void handleCopyUrl()}
              className="w-full py-2.5 px-4 rounded-lg bg-[#D71920] hover:bg-[#AE0011] text-white text-[13px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? copy.linkCopied : copy.copyLink}</span>
            </button>

            <p className="text-[11px] text-[#555555] dark:text-[#B8B8C0] bg-[#F7F7F8] dark:bg-[#252529] rounded-lg p-2.5 leading-snug">
              {copy.apkNote}
            </p>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2 rounded-lg border border-[#E0E0E0] dark:border-[#38383E] text-[#222222] dark:text-[#F2F2F4] text-[13px] font-bold cursor-pointer"
            >
              {copy.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-16 lg:bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-[#B45309] px-3 py-2 text-[12px] font-bold text-white shadow-lg"
    >
      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
        wifi_off
      </span>
      <span>Offline Mode — Showing cached Fivestar News</span>
    </div>
  );
};
