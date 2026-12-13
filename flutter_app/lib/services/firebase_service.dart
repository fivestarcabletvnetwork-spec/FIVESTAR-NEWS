import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:firebase_core/firebase_core.dart';
import '../core/l10n/app_localizations.dart';
import '../models/news_models.dart';

class FivestarFirebaseService {
  static const String firestoreDatabaseId = 'ai-studio-27009ee5-fcc7-4973-a8a7-dbbe9d841346';
  static const String bootstrappedAdminEmail = 'fivestarcabletvnetwork@gmail.com';

  static const String logoUrl =
      'https://lh3.googleusercontent.com/aida/ALJJyrBdkGRD2NtgNhlr8fvcpkJuGMF3d-NarFGSuZ3awaYzoyXP188t7ulxyDaA62uR8Scdfo962IuhYFBKPFloQDONEUIbhQOb9JF_FRNCHpoJIEq7WnPwljRr-Oc5pwlpcy8uEzG1ZkXihjKCOxtWdy4OqM6D1ULinwG0YRhuVNZJcom_enqcRPnvdOyv_NbKvGvIZlFlX1Lz6EJd_EZzRi8ZtdxYrbSO2UG-KxiIfy4AICHcfHDHYPUWthM';

  FirebaseFirestore get _db => FirebaseFirestore.instanceFor(
        app: Firebase.app(),
        databaseId: firestoreDatabaseId,
      );

  FirebaseAuth get _auth => FirebaseAuth.instance;

  Future<UserRole> resolveRole(User? user) async {
    if (user == null) return UserRole.reader;
    if (user.emailVerified && user.email == bootstrappedAdminEmail) {
      return UserRole.admin;
    }
    try {
      final adminDoc = await _db.collection('admins').doc(user.uid).get();
      if (adminDoc.exists) return UserRole.admin;
      final repDoc = await _db.collection('reporters').doc(user.uid).get();
      if (repDoc.exists && repDoc.data()?['status'] == 'active') {
        return UserRole.reporter;
      }
    } catch (_) {
      // Fallback safely to reader role if unauthorized or offline
    }
    return UserRole.reader;
  }

  Future<List<NewsArticle>> fetchPublishedArticles() async {
    try {
      final snap = await _db
          .collection('articles')
          .where('status', isEqualTo: 'published')
          .limit(30)
          .get();
      final remote = snap.docs
          .map((d) => NewsArticle.fromFirestore(d.id, d.data()))
          .toList();
      return [...remote, ...bundledStitchArticles];
    } catch (_) {
      return bundledStitchArticles;
    }
  }

  Future<void> publishOrSubmitDraft({
    required String districtId,
    required String talukaId,
    required String category,
    required bool isAdmin,
    required bool isBreaking,
    required String titleGu,
    required String titleHi,
    required String titleEn,
    required String summary,
    required String body,
    required String imageUrl,
  }) async {
    final user = _auth.currentUser;
    if (user == null) {
      throw Exception('Authentication required');
    }
    final articleId = 'art_${DateTime.now().millisecondsSinceEpoch}';
    await _db.collection('articles').doc(articleId).set({
      'districtId': districtId,
      'talukaId': talukaId,
      'category': category,
      'status': isAdmin ? 'published' : 'draft',
      'isBreaking': isAdmin ? isBreaking : false,
      'titleGu': titleGu.trim(),
      'titleHi': titleHi.trim().isEmpty ? titleGu.trim() : titleHi.trim(),
      'titleEn': titleEn.trim().isEmpty ? titleGu.trim() : titleEn.trim(),
      'summaryGu': summary.trim(),
      'summaryHi': summary.trim(),
      'summaryEn': summary.trim(),
      'bodyGu': body.trim(),
      'bodyHi': body.trim(),
      'bodyEn': body.trim(),
      'imageUrl': imageUrl.trim(),
      'reporterName': user.displayName ?? 'Fivestar Desk',
      'authorId': user.uid,
      'viewsCount': 0,
      'createdAt': FieldValue.serverTimestamp(),
      'updatedAt': FieldValue.serverTimestamp(),
    });
  }

  static const SponsoredAdModel localSponsorAd = SponsoredAdModel(
    title: LocalizedText(
      gu: 'પટેલ જ્વેલર્સ — પોરબંદર',
      hi: 'पटेल ज्वेलर्स — पोरबंदर',
      en: 'Patel Jewellers — Porbandar',
    ),
    description: LocalizedText(
      gu: 'શુદ્ધ ૨૨ કેરેટ સોનાના દાગીના પર મેકિંગ ચાર્જમાં ખાસ છૂટ.',
      hi: 'शुद्ध 22 कैरेट सोने के आभूषणों पर मेकिंग चार्ज में विशेष छूट।',
      en: 'Special making-charge discount on hallmarked 22K gold jewellery.',
    ),
    imageUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrBLcA1akrVksjC7YW00z9G8EpCurLMq5aOxgzoSa3gmobpyCnDI-Q5o7sDcUVYTIHjw7h3LgnhqBqwm4_gcQac4mkSWq-vUGZOEwBJpBXbtfwcjby95OU2IZsHjtFJcDsGWZF-HoLNYDwMPzbAJVWzFRjs6UorztvrAuVCWkSUKWNoWmaZyf3UlOr3oITIoYZY5PsSRqD948Ej4XF2H_jJAweySHVJLLWfFU0MIS2CZbqoue_r6v-RPJLqXMA',
    whatsappUrl: 'https://wa.me/919800000000',
  );

  static const List<NewsArticle> bundledStitchArticles = [
    NewsArticle(
      id: 'porbandar-rain',
      districtId: 'porbandar',
      talukaId: 'kutiyana',
      category: 'gujarat',
      isBreaking: true,
      location: LocalizedText(
        gu: 'પોરબંદર • કુતિયાણા',
        hi: 'पोरबंदर • कुतियाणा',
        en: 'Porbandar • Kutiyana',
      ),
      badge: LocalizedText(
        gu: 'બ્રેકિંગ ન્યૂઝ',
        hi: 'ब्रेकिंग न्यूज़',
        en: 'BREAKING NEWS',
      ),
      title: LocalizedText(
        gu: 'પોરબંદર અને દેવભૂમિ દ્વારકામાં મેઘમહેર, ખેડૂતોમાં ખુશીની લહેર',
        hi: 'पोरबंदर और देवभूमि द्वारका में झमाझम बारिश, किसानों में खुशी की लहर',
        en: 'Monsoon showers bring relief across Porbandar and Devbhumi Dwarka',
      ),
      summary: LocalizedText(
        gu: 'સૌરાષ્ટ્રના દરિયાકાંઠાના વિસ્તારોમાં સવારથી જ ધોધમાર વરસાદ શરૂ થતાં જળાશયોમાં નવા નીરની આવક થઈ છે.',
        hi: 'सौराष्ट्र के तटीय इलाकों में सुबह से तेज बारिश शुरू होने से जलाशयों में नए पानी की आवक हुई है।',
        en: 'Steady rainfall along the Saurashtra coast since morning has boosted water levels across local reservoirs.',
      ),
      body: LocalizedText(
        gu: 'પોરબંદર, કુતિયાણા અને રાણાવાવ સહિત સમગ્ર પંથકમાં વહેલી સવારથી જ મેઘરાજાની ધમાકેદાર એન્ટ્રી થઈ છે. સતત વરસી રહેલા વરસાદના કારણે જળાશયોમાં નવા નીરની આવક નોંધાઈ છે.',
        hi: 'पोरबंदर, कुतियाणा और राणावाव सहित पूरे क्षेत्र में सुबह से ही जोरदार बारिश शुरू हो गई है। स्थानीय जलाशयों में नए पानी की आवक दर्ज की गई है।',
        en: 'Heavy morning rainfall swept across Porbandar, Kutiyana, and Ranavav talukas, bringing fresh inflow into regional check dams and key reservoirs.',
      ),
      meta: LocalizedText(
        gu: '૧૨ મિનિટ પહેલાં • રિપોર્ટર: રાજેશ મહેતા',
        hi: '12 मिनट पहले • रिपोर्टर: राजेश मेहता',
        en: '12m ago • Reporter: Rajesh Mehta',
      ),
      imageUrl:
          'https://lh3.googleusercontent.com/aida/ALJJyrDcsARZVkHP_0X7Aae5962opcVkqHiB2swrEURr4JmTAHl0uLBOdr4IuCvW2m1e2_gveB0pAdQif58kSiIW8gXjxhVV1AfBNboKgBkTZuOg5FvLC0C_yENT1izXNryMjyPUE-69kATGPgEOwaUcLCgUjpyW7xAGEnUAokkVm-Uobvm_qjLNx625AMHB78tha3bypjdQpB-O0i4QUaNRDn5ZPB3i8KWqbtMVOt1NRADdEZSd-XESIEVaVJr5QQ',
    ),
    NewsArticle(
      id: 'rajkot-busport',
      districtId: 'rajkot',
      talukaId: 'gondal',
      category: 'gujarat',
      location: LocalizedText(
        gu: 'રાજકોટ • ગોંડલ',
        hi: 'राजकोट • गोंडल',
        en: 'Rajkot • Gondal',
      ),
      title: LocalizedText(
        gu: 'રાજકોટમાં નવા આધુનિક બસ પોર્ટનું લોકાર્પણ, મુસાફરો માટે ડિજિટલ સુવિધા',
        hi: 'राजकोट में नए आधुनिक बस पोर्ट का लोकार्पण, यात्रियों के लिए डिजिटल सुविधा',
        en: 'New modern bus port inaugurated in Rajkot with digital passenger amenities',
      ),
      summary: LocalizedText(
        gu: 'સૌરાષ્ટ્રના મુસાફરો માટે એરપોર્ટ જેવી આધુનિક સુવિધાઓ અને ડિજિટલ ટિકિટિંગ કિયોસ્ક શરૂ.',
        hi: 'सौराष्ट्र के यात्रियों के लिए एयरपोर्ट जैसी आधुनिक सुविधाएं और डिजिटल टिकटिंग कियोस्क शुरू।',
        en: 'Airport-style lounges, live bus tracking displays, and digital ticketing counters open in Rajkot.',
      ),
      body: LocalizedText(
        gu: 'રાજકોટ શહેર અને ગોંડલ રૂટના હજારો દૈનિક મુસાફરો માટે નવનિર્મિત અત્યાધુનિક બસ પોર્ટનું વિધિવત લોકાર્પણ કરવામાં આવ્યું છે.',
        hi: 'राजकोट शहर और गोंडल रूट के हजारों दैनिक यात्रियों के लिए नया आधुनिक बस पोर्ट समर्पित किया गया।',
        en: 'Thousands of daily commuters traveling between Rajkot and Gondal now have access to the newly inaugurated modern bus port terminal.',
      ),
      meta: LocalizedText(
        gu: '૨૫ મિનિટ પહેલાં • ૩.૪K વ્યૂ',
        hi: '25 मिनट पहले • 3.4K व्यूज',
        en: '25m ago • 3.4K views',
      ),
      imageUrl:
          'https://lh3.googleusercontent.com/aida/ALJJyrDABB4ZuN6eoFMtULrN7wu3ufVyuU18UeNDEMGn2lXU0QCZnI7AN4Z3qtn-qbnkt3JXvZ_fKMQ0jro7TZNLFWw0eGoHHdc8Z0hdc2JNVwh-NQebn3kSLkj8ybhEeMXAGdCtECywv-uBEuI1pWje1G7c8j2Y-0FGgTh4nH2uK9KPaeDlH8pU5Inkxem9tBrb6mT8VCge9bCTZGwLXX2OiMnpVa-khtj9zJ7aAhmjeUJoxvum8NaDR10uF0VmoQ',
    ),
    NewsArticle(
      id: 'jamnagar-farmers',
      districtId: 'jamnagar',
      talukaId: 'lalpur',
      category: 'agri',
      location: LocalizedText(
        gu: 'જામનગર • લાલપુર',
        hi: 'जामनगर • लालपुर',
        en: 'Jamnagar • Lalpur',
      ),
      title: LocalizedText(
        gu: 'લાલપુર તાલુકામાં ખેડૂત સહાય કેમ્પનું આયોજન, પાક વીમા અંગે માર્ગદર્શન',
        hi: 'लालपुर तालुका में किसान सहायता शिविर का आयोजन, फसल बीमा पर मार्गदर्शन',
        en: 'Farmer assistance camp held in Lalpur taluka covering crop insurance',
      ),
      summary: LocalizedText(
        gu: 'કૃષિ નિષ્ણાતોએ ખાતર વ્યવસ્થાપન, ડ્રિપ ઇરિગેશન અને પાક સુરક્ષા અંગે માર્ગદર્શન આપ્યું.',
        hi: 'कृषि विशेषज्ञों ने उर्वरक प्रबंधन, ड्रिप सिंचाई और फसल सुरक्षा पर मार्गदर्शन दिया।',
        en: 'Agronomy specialists guided growers on soil health, drip irrigation subsidies, and digital crop registration.',
      ),
      body: LocalizedText(
        gu: 'જામનગર જિલ્લાના લાલપુર તાલુકા મથકે વિશેષ ખેડૂત માર્ગદર્શન અને સહાય કેમ્પ યોજાયો હતો, જેમાં ૨૫ ગામોના ખેડૂતો જોડાયા હતા.',
        hi: 'जामनगर जिले के लालपुर तालुका केंद्र में आयोजित विशेष किसान सहायता शिविर में 25 गांवों के किसानों ने भाग लिया।',
        en: 'Over 400 growers from 25 villages attended a dedicated farmer assistance camp in Lalpur taluka covering crop insurance documentation.',
      ),
      meta: LocalizedText(
        gu: '૪૨ મિનિટ પહેલાં • ૧.૯K વ્યૂ',
        hi: '42 मिनट पहले • 1.9K व्यूज',
        en: '42m ago • 1.9K views',
      ),
      imageUrl:
          'https://lh3.googleusercontent.com/aida/ALJJyrD1WaInXQxuFyADm3_-Q506eCmTMCqWoEE4eZIeRNSn26juPWkxbYkSQwQz29dA7G_XdwZIMl9z-DJYovgG58TeusVu5Otbk3E5UiD12IfamIvcBcN6hNxO8lR0OmeReag4rUd6y8sduI7B9h8x_vTk_a506ixbG1PpG35q74nTEDTCyHGSBugRa7j1PhlAGDyTUbUJ8ZHCjZU9dqcQQkye8aRJ4TMzc4JE-rIlIQr7Whx5b2qU3gUaPWTe5lXyCg',
    ),
  ];

  static const List<VideoReportItem> bundledVideos = [
    VideoReportItem(
      id: 'vid-1',
      duration: '04:18',
      location: LocalizedText(
        gu: 'પોરબંદર • કુતિયાણા',
        hi: 'पोरबंदर • कुतियाणा',
        en: 'Porbandar • Kutiyana',
      ),
      title: LocalizedText(
        gu: 'ગ્રાઉન્ડ રિપોર્ટ: પોરબંદર પંથકમાં વરસાદી માહોલની સીધી તસવીરો',
        hi: 'ग्राउंड रिपोर्ट: पोरबंदर क्षेत्र में बारिश के ताज़ा हालात',
        en: 'Ground Report: Live monsoon visuals from Porbandar coast',
      ),
      meta: LocalizedText(
        gu: '૨૦ મિનિટ પહેલાં • ૧૪.૨K વ્યૂ',
        hi: '20 मिनट पहले • 14.2K व्यूज',
        en: '20m ago • 14.2K views',
      ),
      thumbnailUrl:
          'https://lh3.googleusercontent.com/aida/ALJJyrDcsARZVkHP_0X7Aae5962opcVkqHiB2swrEURr4JmTAHl0uLBOdr4IuCvW2m1e2_gveB0pAdQif58kSiIW8gXjxhVV1AfBNboKgBkTZuOg5FvLC0C_yENT1izXNryMjyPUE-69kATGPgEOwaUcLCgUjpyW7xAGEnUAokkVm-Uobvm_qjLNx625AMHB78tha3bypjdQpB-O0i4QUaNRDn5ZPB3i8KWqbtMVOt1NRADdEZSd-XESIEVaVJr5QQ',
    ),
    VideoReportItem(
      id: 'vid-2',
      duration: '02:55',
      location: LocalizedText(
        gu: 'રાજકોટ • ગોંડલ',
        hi: 'राजकोट • गोंडल',
        en: 'Rajkot • Gondal',
      ),
      title: LocalizedText(
        gu: 'રાજકોટ નવા બસ પોર્ટની ખાસ ઝલક: ડિજિટલ મુસાફર સુવિધાઓ',
        hi: 'राजकोट नए बस पोर्ट की खास झलक: डिजिटल यात्री सुविधाएं',
        en: 'Inside Rajkot’s new modern bus port and passenger lounge',
      ),
      meta: LocalizedText(
        gu: '૧ કલાક પહેલાં • ૬.૩K વ્યૂ',
        hi: '1 घंटे पहले • 6.3K व्यूज',
        en: '1h ago • 6.3K views',
      ),
      thumbnailUrl:
          'https://lh3.googleusercontent.com/aida/ALJJyrDABB4ZuN6eoFMtULrN7wu3ufVyuU18UeNDEMGn2lXU0QCZnI7AN4Z3qtn-qbnkt3JXvZ_fKMQ0jro7TZNLFWw0eGoHHdc8Z0hdc2JNVwh-NQebn3kSLkj8ybhEeMXAGdCtECywv-uBEuI1pWje1G7c8j2Y-0FGgTh4nH2uK9KPaeDlH8pU5Inkxem9tBrb6mT8VCge9bCTZGwLXX2OiMnpVa-khtj9zJ7aAhmjeUJoxvum8NaDR10uF0VmoQ',
    ),
  ];
}
