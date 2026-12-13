enum AppLanguage { gu, hi, en }

extension AppLanguageMeta on AppLanguage {
  String get shortCode {
    switch (this) {
      case AppLanguage.gu:
        return 'ગુ';
      case AppLanguage.hi:
        return 'हि';
      case AppLanguage.en:
        return 'EN';
    }
  }

  String get displayName {
    switch (this) {
      case AppLanguage.gu:
        return 'ગુજરાતી';
      case AppLanguage.hi:
        return 'हिन्दी';
      case AppLanguage.en:
        return 'English';
    }
  }
}

class LocalizedText {
  final String gu;
  final String hi;
  final String en;

  const LocalizedText({
    required this.gu,
    required this.hi,
    required this.en,
  });

  String of(AppLanguage lang) {
    switch (lang) {
      case AppLanguage.gu:
        return gu;
      case AppLanguage.hi:
        return hi;
      case AppLanguage.en:
        return en;
    }
  }
}

class AppStrings {
  static String get(AppLanguage lang, String key) {
    return _dict[lang]?[key] ?? _dict[AppLanguage.en]![key] ?? key;
  }

  static const Map<AppLanguage, Map<String, String>> _dict = {
    AppLanguage.gu: {
      'breaking': 'બ્રેકિંગ',
      'breaking_ticker': 'પોરબંદર-દ્વારકા પંથકમાં ભારે વરસાદની આગાહી, તંત્ર એલર્ટ મોડ પર',
      'location_title': 'જિલ્લો અને તાલુકો પસંદ કરો',
      'state_pill': 'ગુજરાત',
      'district': 'જિલ્લો',
      'taluka': 'તાલુકો',
      'cat_all': 'બધા',
      'cat_gujarat': 'ગુજરાત',
      'cat_politics': 'રાજકારણ',
      'cat_agri': 'ખેતી',
      'cat_sports': 'રમતગમત',
      'latest_news': 'તાજા સમાચાર',
      'view_all': 'બધા જુઓ',
      'share': 'શેર',
      'nav_home': 'હોમ',
      'nav_news': 'સમાચાર',
      'nav_videos': 'વિડિયો',
      'nav_livetv': 'લાઇવ ટીવી',
      'nav_more': 'વધુ',
      'sponsored': 'જાહેરાત • SPONSORED',
      'ad_cta': 'WhatsApp સંપર્ક',
      'videos_title': 'વિડિયો બુલેટિન',
      'livetv_title': 'ફાઇવસ્ટાર લાઇવ ટીવી',
      'more_title': 'વધુ અને સેટિંગ્સ',
      'admin_desk': 'એડમિન અને રિપોર્ટર ડેસ્ક',
      'sign_in_google': 'Google વડે સાઇન ઇન કરો',
      'publish_story': 'સમાચાર પ્રકાશિત કરો',
      'submit_draft': 'ડ્રાફ્ટ મોકલો',
      'breaking_alerts_title': 'ગુજરાત બ્રેકિંગ ન્યૂઝ એલર્ટ (FCM)',
      'breaking_alerts_desc': 'તમારા પસંદ કરેલ જિલ્લા અને ગુજરાતના તાજા બ્રેકિંગ સમાચારના ત્વરિત નોટિફિકેશન મેળવો.',
    },
    AppLanguage.hi: {
      'breaking': 'ब्रेकिंग',
      'breaking_ticker': 'पोरबंदर-द्वारका क्षेत्र में भारी बारिश का अलर्ट, प्रशासन सतर्क',
      'location_title': 'जिला और तालुका चुनें',
      'state_pill': 'गुजरात',
      'district': 'जिला',
      'taluka': 'तालुका',
      'cat_all': 'सभी',
      'cat_gujarat': 'गुजरात',
      'cat_politics': 'राजनीति',
      'cat_agri': 'कृषि',
      'cat_sports': 'खेल',
      'latest_news': 'ताज़ा समाचार',
      'view_all': 'सभी देखें',
      'share': 'शेयर',
      'nav_home': 'होम',
      'nav_news': 'समाचार',
      'nav_videos': 'वीडियो',
      'nav_livetv': 'लाइव टीवी',
      'nav_more': 'अधिक',
      'sponsored': 'विज्ञापन • SPONSORED',
      'ad_cta': 'WhatsApp संपर्क',
      'videos_title': 'वीडियो बुलेटिन',
      'livetv_title': 'फाइवस्टार लाइव टीवी',
      'more_title': 'अधिक और सेटिंग्स',
      'admin_desk': 'एडमिन और रिपोर्टर डेस्क',
      'sign_in_google': 'Google से साइन इन करें',
      'publish_story': 'समाचार प्रकाशित करें',
      'submit_draft': 'ड्राफ्ट भेजें',
      'breaking_alerts_title': 'गुजरात ब्रेकिंग न्यूज़ अलर्ट (FCM)',
      'breaking_alerts_desc': 'अपने चुने हुए जिले और गुजरात की ताज़ा ब्रेकिंग खबरों के तुरंत नोटिफिकेशन पाएं।',
    },
    AppLanguage.en: {
      'breaking': 'BREAKING',
      'breaking_ticker': 'Heavy rain alert across Porbandar-Dwarka coast, administration on alert',
      'location_title': 'Select District & Taluka',
      'state_pill': 'Gujarat',
      'district': 'District',
      'taluka': 'Taluka',
      'cat_all': 'All',
      'cat_gujarat': 'Gujarat',
      'cat_politics': 'Politics',
      'cat_agri': 'Agriculture',
      'cat_sports': 'Sports',
      'latest_news': 'Latest News',
      'view_all': 'View All',
      'share': 'Share',
      'nav_home': 'Home',
      'nav_news': 'News',
      'nav_videos': 'Videos',
      'nav_livetv': 'Live TV',
      'nav_more': 'More',
      'sponsored': 'Advertisement • SPONSORED',
      'ad_cta': 'WhatsApp Us',
      'videos_title': 'Video Bulletins',
      'livetv_title': 'Fivestar Live TV',
      'more_title': 'More & Settings',
      'admin_desk': 'Admin & Reporter Desk',
      'sign_in_google': 'Sign in with Google',
      'publish_story': 'Publish Story',
      'submit_draft': 'Submit Draft',
      'breaking_alerts_title': 'Gujarat Breaking News Alerts (FCM)',
      'breaking_alerts_desc': 'Receive instant push alerts for Gujarat breaking news and your selected district.',
    },
  };
}
