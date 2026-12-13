import '../core/l10n/app_localizations.dart';

enum UserRole { admin, reporter, reader }

class NewsArticle {
  final String id;
  final String districtId;
  final String talukaId;
  final String category;
  final bool isBreaking;
  final LocalizedText location;
  final LocalizedText? badge;
  final LocalizedText title;
  final LocalizedText summary;
  final LocalizedText body;
  final LocalizedText meta;
  final String imageUrl;

  const NewsArticle({
    required this.id,
    required this.districtId,
    required this.talukaId,
    required this.category,
    this.isBreaking = false,
    required this.location,
    this.badge,
    required this.title,
    required this.summary,
    required this.body,
    required this.meta,
    required this.imageUrl,
  });

  factory NewsArticle.fromFirestore(String id, Map<String, dynamic> data) {
    final dist = (data['districtId'] ?? 'porbandar') as String;
    final tal = (data['talukaId'] ?? 'all') as String;
    return NewsArticle(
      id: id,
      districtId: dist,
      talukaId: tal,
      category: (data['category'] ?? 'gujarat') as String,
      isBreaking: (data['isBreaking'] ?? false) as bool,
      location: LocalizedText(gu: dist, hi: dist, en: dist),
      badge: (data['isBreaking'] == true)
          ? const LocalizedText(
              gu: 'બ્રેકિંગ ન્યૂઝ',
              hi: 'ब्रेकिंग न्यूज़',
              en: 'BREAKING NEWS',
            )
          : null,
      title: LocalizedText(
        gu: (data['titleGu'] ?? '') as String,
        hi: (data['titleHi'] ?? '') as String,
        en: (data['titleEn'] ?? '') as String,
      ),
      summary: LocalizedText(
        gu: (data['summaryGu'] ?? '') as String,
        hi: (data['summaryHi'] ?? '') as String,
        en: (data['summaryEn'] ?? '') as String,
      ),
      body: LocalizedText(
        gu: (data['bodyGu'] ?? '') as String,
        hi: (data['bodyHi'] ?? '') as String,
        en: (data['bodyEn'] ?? '') as String,
      ),
      meta: LocalizedText(
        gu: 'હમણાં જ • રિપોર્ટર: ${data['reporterName'] ?? 'Fivestar'}',
        hi: 'अभी • रिपोर्टर: ${data['reporterName'] ?? 'Fivestar'}',
        en: 'Just now • Reporter: ${data['reporterName'] ?? 'Fivestar'}',
      ),
      imageUrl: (data['imageUrl'] ?? '') as String,
    );
  }
}

class VideoReportItem {
  final String id;
  final String duration;
  final LocalizedText location;
  final LocalizedText title;
  final LocalizedText meta;
  final String thumbnailUrl;

  const VideoReportItem({
    required this.id,
    required this.duration,
    required this.location,
    required this.title,
    required this.meta,
    required this.thumbnailUrl,
  });
}

class SponsoredAdModel {
  final LocalizedText title;
  final LocalizedText description;
  final String imageUrl;
  final String whatsappUrl;

  const SponsoredAdModel({
    required this.title,
    required this.description,
    required this.imageUrl,
    required this.whatsappUrl,
  });
}
