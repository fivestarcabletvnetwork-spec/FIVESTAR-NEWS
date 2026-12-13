import { CategoryId, Language } from '../types/news';

export const CATEGORY_LABELS: Record<CategoryId, Record<Language, string>> = {
  all: { gu: 'બધા', hi: 'सभी', en: 'All' },
  gujarat: { gu: 'ગુજરાત', hi: 'गुजरात', en: 'Gujarat' },
  politics: { gu: 'રાજકારણ', hi: 'राजनीति', en: 'Politics' },
  agri: { gu: 'ખેતી', hi: 'कृषि', en: 'Agriculture' },
  sports: { gu: 'રમતગમત', hi: 'खेल', en: 'Sports' },
  business: { gu: 'વ્યાપાર', hi: 'व्यापार', en: 'Business' },
};

export const UI_STRINGS: Record<Language, {
  breakingLabel: string;
  locationTitle: string;
  stateLabel: string;
  districtLabel: string;
  talukaLabel: string;
  resetFilter: string;
  showingAllRegional: string;
  latestTitle: string;
  viewAll: string;
  share: string;
  copiedToast: string;
  save: string;
  saved: string;
  reporterPrefix: string;
  navHome: string;
  navNews: string;
  navVideos: string;
  navLiveTv: string;
  navMore: string;
  searchPlaceholder: string;
  searchTitle: string;
  noResults: string;
  notificationsTitle: string;
  markAllRead: string;
  allCaughtUp: string;
  promoteBusinessTitle: string;
  promoteBusinessDesc: string;
  advertiseCta: string;
  newsDeskTitle: string;
  sortLatest: string;
  sortPopular: string;
  savedOnly: string;
  allStories: string;
  videosTitle: string;
  videosSubtitle: string;
  watchNow: string;
  liveTvTitle: string;
  liveTvSubtitle: string;
  liveTag: string;
  scheduleTitle: string;
  nowPlaying: string;
  upNext: string;
  moreTitle: string;
  savedStoriesTitle: string;
  noSavedStories: string;
  preferencesTitle: string;
  languageLabel: string;
  themeLabel: string;
  lightMode: string;
  darkMode: string;
  textSizeLabel: string;
  homeDistrictLabel: string;
  citizenReporterTitle: string;
  citizenReporterDesc: string;
  submitTipBtn: string;
  yourName: string;
  storyHeadline: string;
  storyDetails: string;
  sendReport: string;
  tipSubmitted: string;
  adModalTitle: string;
  adModalDesc: string;
  businessName: string;
  phoneNumber: string;
  adMessage: string;
  sendInquiry: string;
  adSubmitted: string;
  relatedStories: string;
  close: string;
  quickLiveTitle: string;
  watchLiveTv: string;
  regionalBulletinTitle: string;
}> = {
  gu: {
    breakingLabel: 'બ્રેકિંગ',
    locationTitle: 'જિલ્લો અને તાલુકો પસંદ કરો',
    stateLabel: 'ગુજરાત',
    districtLabel: 'જિલ્લો',
    talukaLabel: 'તાલુકો',
    resetFilter: 'ફિલ્ટર રીસેટ',
    showingAllRegional: 'પસંદ કરેલ વિસ્તારમાં કોઈ સીધા સમાચાર નથી — ગુજરાતના અન્ય મહત્વના સમાચાર દર્શાવાય છે',
    latestTitle: 'તાજા સમાચાર',
    viewAll: 'બધા જુઓ',
    share: 'શેર',
    copiedToast: 'સમાચારની લિંક કૉપી થઈ ગઈ',
    save: 'સાચવો',
    saved: 'સાચવેલ',
    reporterPrefix: 'રિપોર્ટર:',
    navHome: 'હોમ',
    navNews: 'સમાચાર',
    navVideos: 'વિડિયો',
    navLiveTv: 'લાઇવ ટીવી',
    navMore: 'વધુ',
    searchPlaceholder: 'સમાચાર, જિલ્લો અથવા તાલુકો શોધો...',
    searchTitle: 'સમાચાર શોધો',
    noResults: 'કોઈ સમાચાર મળ્યા નથી. બીજો શબ્દ પ્રયાસ કરો.',
    notificationsTitle: 'તાજા એલર્ટ અને સૂચનાઓ',
    markAllRead: 'બધું વંચાયેલું કરો',
    allCaughtUp: 'બધા એલર્ટ વાંચી લેવાયા છે',
    promoteBusinessTitle: 'તમારા સ્થાનિક વ્યવસાયની જાહેરાત આપો',
    promoteBusinessDesc: 'પોરબંદર, સૌરાષ્ટ્ર અને ગુજરાતના લાખો વાચકો સુધી સીધા પહોંચો.',
    advertiseCta: 'જાહેરાત માટે સંપર્ક',
    newsDeskTitle: 'સમાચાર ડેસ્ક',
    sortLatest: 'નવીનતમ',
    sortPopular: 'સૌથી વધુ વંચાયેલા',
    savedOnly: 'સાચવેલા સમાચાર',
    allStories: 'બધા સમાચાર',
    videosTitle: 'વિડિયો બુલેટિન અને ગ્રાઉન્ડ રિપોર્ટ',
    videosSubtitle: 'ગુજરાતના દરેક જિલ્લામાંથી તાજા વિડિયો અહેવાલો',
    watchNow: 'જુઓ',
    liveTvTitle: 'ફાઇવસ્ટાર ન્યૂઝ લાઇવ ટીવી',
    liveTvSubtitle: '૨૪×૭ ગુજરાતી અને પ્રાદેશિક સમાચાર પ્રસારણ',
    liveTag: 'લાઇવ',
    scheduleTitle: 'આજનો કાર્યક્રમ',
    nowPlaying: 'હાલ પ્રસારિત',
    upNext: 'આગળ',
    moreTitle: 'સેટિંગ્સ અને સેવાઓ',
    savedStoriesTitle: 'સાચવેલા સમાચાર',
    noSavedStories: 'તમે હજી સુધી કોઈ સમાચાર સાચવ્યા નથી. કોઈપણ સમાચાર ખોલીને સાચવો.',
    preferencesTitle: 'એપ પસંદગીઓ',
    languageLabel: 'ભાષા',
    themeLabel: 'થીમ મોડ',
    lightMode: 'લાઇટ',
    darkMode: 'ડાર્ક',
    textSizeLabel: 'વાંચન ફોન્ટ સાઇઝ',
    homeDistrictLabel: 'મુખ્ય જિલ્લો',
    citizenReporterTitle: 'સિટિઝન રિપોર્ટર બનો',
    citizenReporterDesc: 'તમારા વિસ્તારની ઘટના અથવા સમસ્યા અમારા ન્યૂઝરૂમને મોકલો.',
    submitTipBtn: 'સમાચાર મોકલો',
    yourName: 'તમારું નામ',
    storyHeadline: 'સમાચારનું શીર્ષક',
    storyDetails: 'વિગતવાર માહિતી',
    sendReport: 'રિપોર્ટ મોકલો',
    tipSubmitted: 'તમારો રિપોર્ટ ન્યૂઝ ડેસ્કને મોકલાયો છે',
    adModalTitle: 'સ્થાનિક જાહેરાત પૂછપરછ',
    adModalDesc: 'અમારી માર્કેટિંગ ટીમ તમારી સાથે સીધો સંપર્ક કરશે.',
    businessName: 'દુકાન / વ્યવસાયનું નામ',
    phoneNumber: 'મોબાઇલ નંબર',
    adMessage: 'જાહેરાતની વિગત',
    sendInquiry: 'પૂછપરછ મોકલો',
    adSubmitted: 'જાહેરાતની વિનંતી સફળતાપૂર્વક નોંધાઈ છે',
    relatedStories: 'સંબંધિત સમાચાર',
    close: 'બંધ કરો',
    quickLiveTitle: 'લાઇવ બુલેટિન ચાલુ છે',
    watchLiveTv: 'લાઇવ ટીવી જુઓ',
    regionalBulletinTitle: 'જિલ્લા હવામાન અને જળાશય સ્થિતિ',
  },
  hi: {
    breakingLabel: 'ब्रेकिंग',
    locationTitle: 'जिला और तालुका चुनें',
    stateLabel: 'गुजरात',
    districtLabel: 'जिला',
    talukaLabel: 'तालुका',
    resetFilter: 'फ़िल्टर रीसेट',
    showingAllRegional: 'चयनित क्षेत्र में कोई सीधी खबर नहीं — गुजरात की अन्य प्रमुख खबरें दिखाई जा रही हैं',
    latestTitle: 'ताज़ा समाचार',
    viewAll: 'सभी देखें',
    share: 'शेयर',
    copiedToast: 'खबर का लिंक कॉपी हो गया',
    save: 'सहेजें',
    saved: 'सहेजा गया',
    reporterPrefix: 'रिपोर्टर:',
    navHome: 'होम',
    navNews: 'समाचार',
    navVideos: 'वीडियो',
    navLiveTv: 'लाइव टीवी',
    navMore: 'अधिक',
    searchPlaceholder: 'समाचार, जिला या तालुका खोजें...',
    searchTitle: 'समाचार खोजें',
    noResults: 'कोई समाचार नहीं मिला। दूसरा शब्द आज़माएं।',
    notificationsTitle: 'ताज़ा अलर्ट और सूचनाएं',
    markAllRead: 'सभी को पढ़ा हुआ मानें',
    allCaughtUp: 'सभी अलर्ट पढ़ लिए गए हैं',
    promoteBusinessTitle: 'अपने स्थानीय व्यवसाय का विज्ञापन करें',
    promoteBusinessDesc: 'पोरबंदर, सौराष्ट्र और गुजरात के लाखों पाठकों तक सीधे पहुंचें।',
    advertiseCta: 'विज्ञापन के लिए संपर्क करें',
    newsDeskTitle: 'समाचार डेस्क',
    sortLatest: 'नवीनतम',
    sortPopular: 'सर्वाधिक पढ़े गए',
    savedOnly: 'सहेजे गए समाचार',
    allStories: 'सभी समाचार',
    videosTitle: 'वीडियो बुलेटिन और ग्राउंड रिपोर्ट',
    videosSubtitle: 'गुजरात के हर जिले से ताज़ा वीडियो रिपोर्ट',
    watchNow: 'देखें',
    liveTvTitle: 'फाइवस्टार न्यूज़ लाइव टीवी',
    liveTvSubtitle: '24×7 गुजराती और क्षेत्रीय समाचार प्रसारण',
    liveTag: 'लाइव',
    scheduleTitle: 'आज का कार्यक्रम',
    nowPlaying: 'अभी प्रसारित',
    upNext: 'अगला',
    moreTitle: 'सेटिंग्स और सेवाएं',
    savedStoriesTitle: 'सहेजे गए समाचार',
    noSavedStories: 'आपने अभी तक कोई समाचार नहीं सहेजा है।',
    preferencesTitle: 'ऐप प्राथमिकताएं',
    languageLabel: 'भाषा',
    themeLabel: 'थीम मोड',
    lightMode: 'लाइट',
    darkMode: 'डार्क',
    textSizeLabel: 'फ़ॉन्ट आकार',
    homeDistrictLabel: 'मुख्य जिला',
    citizenReporterTitle: 'सिटिज़न रिपोर्टर बनें',
    citizenReporterDesc: 'अपने क्षेत्र की खबर या समस्या सीधे हमारे न्यूज़रूम को भेजें।',
    submitTipBtn: 'खबर भेजें',
    yourName: 'आपका नाम',
    storyHeadline: 'खबर का शीर्षक',
    storyDetails: 'विस्तृत जानकारी',
    sendReport: 'रिपोर्ट भेजें',
    tipSubmitted: 'आपकी रिपोर्ट न्यूज़ डेस्क को भेज दी गई है',
    adModalTitle: 'स्थानीय विज्ञापन पूछताछ',
    adModalDesc: 'हमारी टीम आपसे शीघ्र संपर्क करेगी।',
    businessName: 'दुकान / व्यवसाय का नाम',
    phoneNumber: 'मोबाइल नंबर',
    adMessage: 'विज्ञापन विवरण',
    sendInquiry: 'पूछताछ भेजें',
    adSubmitted: 'आपका विज्ञापन अनुरोध सफलतापूर्वक दर्ज हो गया है',
    relatedStories: 'संबंधित खबरें',
    close: 'बंद करें',
    quickLiveTitle: 'लाइव बुलेटिन जारी है',
    watchLiveTv: 'लाइव टीवी देखें',
    regionalBulletinTitle: 'जिला मौसम और जलाशय अपडेट',
  },
  en: {
    breakingLabel: 'BREAKING',
    locationTitle: 'Select District & Taluka',
    stateLabel: 'Gujarat',
    districtLabel: 'District',
    talukaLabel: 'Taluka',
    resetFilter: 'Reset Filter',
    showingAllRegional: 'No direct stories in this taluka — showing top regional Gujarat news',
    latestTitle: 'Latest News',
    viewAll: 'View All',
    share: 'Share',
    copiedToast: 'Story link copied to clipboard',
    save: 'Save',
    saved: 'Saved',
    reporterPrefix: 'Reporter:',
    navHome: 'Home',
    navNews: 'News',
    navVideos: 'Videos',
    navLiveTv: 'Live TV',
    navMore: 'More',
    searchPlaceholder: 'Search news, district, or taluka...',
    searchTitle: 'Search News',
    noResults: 'No matching stories found. Try another keyword.',
    notificationsTitle: 'Breaking Alerts & Updates',
    markAllRead: 'Mark all read',
    allCaughtUp: 'All notifications read',
    promoteBusinessTitle: 'Advertise Your Local Business',
    promoteBusinessDesc: 'Reach readers across Porbandar, Saurashtra, and all Gujarat districts.',
    advertiseCta: 'Inquire Now',
    newsDeskTitle: 'News Desk',
    sortLatest: 'Latest',
    sortPopular: 'Most Viewed',
    savedOnly: 'Saved Stories',
    allStories: 'All Stories',
    videosTitle: 'Video Bulletins & Field Reports',
    videosSubtitle: 'Fresh ground reporting from every district of Gujarat',
    watchNow: 'Watch',
    liveTvTitle: 'Fivestar News Live TV',
    liveTvSubtitle: '24×7 Gujarati & regional broadcast desk',
    liveTag: 'LIVE',
    scheduleTitle: 'Today’s Broadcast Schedule',
    nowPlaying: 'Now Playing',
    upNext: 'Up Next',
    moreTitle: 'Settings & Reader Services',
    savedStoriesTitle: 'Saved Stories',
    noSavedStories: 'You have not saved any stories yet. Open any article to bookmark it.',
    preferencesTitle: 'App Preferences',
    languageLabel: 'Language',
    themeLabel: 'Appearance',
    lightMode: 'Light',
    darkMode: 'Dark',
    textSizeLabel: 'Article Text Size',
    homeDistrictLabel: 'Default District',
    citizenReporterTitle: 'Citizen Reporter Desk',
    citizenReporterDesc: 'Send breaking local tips, civic issues, or community news directly to our editors.',
    submitTipBtn: 'Send News Tip',
    yourName: 'Your Name',
    storyHeadline: 'Headline',
    storyDetails: 'Details & Location',
    sendReport: 'Submit Report',
    tipSubmitted: 'Your report has been sent to the newsroom',
    adModalTitle: 'Local Advertising Inquiry',
    adModalDesc: 'Our regional desk will connect with you shortly.',
    businessName: 'Shop / Business Name',
    phoneNumber: 'Mobile Number',
    adMessage: 'Campaign Details',
    sendInquiry: 'Send Inquiry',
    adSubmitted: 'Advertising inquiry submitted successfully',
    relatedStories: 'Related Stories',
    close: 'Close',
    quickLiveTitle: 'Live Bulletin On Air',
    watchLiveTv: 'Watch Live TV',
    regionalBulletinTitle: 'District Weather & Reservoir Bulletin',
  },
};
