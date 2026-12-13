import 'package:flutter/material.dart';
import '../core/l10n/app_localizations.dart';
import '../core/theme/app_theme.dart';
import '../models/news_models.dart';
import '../services/firebase_service.dart';
import '../widgets/category_chips_bar.dart';
import '../widgets/district_taluka_filter.dart';
import '../widgets/news_cards.dart';

class HomeScreen extends StatelessWidget {
  final AppLanguage language;
  final String selectedDistrict;
  final String selectedTaluka;
  final String selectedCategory;
  final List<NewsArticle> articles;
  final ValueChanged<String> onDistrictChanged;
  final ValueChanged<String> onTalukaChanged;
  final ValueChanged<String> onCategorySelected;
  final ValueChanged<NewsArticle> onArticleTap;
  final VoidCallback onViewAllTap;

  const HomeScreen({
    super.key,
    required this.language,
    required this.selectedDistrict,
    required this.selectedTaluka,
    required this.selectedCategory,
    required this.articles,
    required this.onDistrictChanged,
    required this.onTalukaChanged,
    required this.onCategorySelected,
    required this.onArticleTap,
    required this.onViewAllTap,
  });

  @override
  Widget build(BuildContext context) {
    final featured = articles.isNotEmpty ? articles.first : null;
    final latest = articles.length > 1 ? articles.sublist(1) : <NewsArticle>[];

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        DistrictTalukaFilterCard(
          language: language,
          selectedDistrict: selectedDistrict,
          selectedTaluka: selectedTaluka,
          onDistrictChanged: onDistrictChanged,
          onTalukaChanged: onTalukaChanged,
        ),
        const SizedBox(height: 16),
        CategoryChipsBar(
          language: language,
          selectedCategory: selectedCategory,
          onCategorySelected: onCategorySelected,
        ),
        const SizedBox(height: 16),
        if (featured != null)
          FeaturedStoryCard(
            article: featured,
            language: language,
            onTap: () => onArticleTap(featured),
          ),
        const SizedBox(height: 20),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              AppStrings.get(language, 'latest_news'),
              style: Theme.of(context).textTheme.headlineSmall,
            ),
            TextButton(
              onPressed: onViewAllTap,
              child: Text(
                AppStrings.get(language, 'view_all'),
                style: const TextStyle(
                  color: FivestarColors.lightPrimary,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        ...latest.map(
          (article) => Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: CompactNewsRowCard(
              article: article,
              language: language,
              onTap: () => onArticleTap(article),
            ),
          ),
        ),
        SponsoredAdCard(
          ad: FivestarFirebaseService.localSponsorAd,
          language: language,
        ),
        const SizedBox(height: 12),
        const AdMobBannerSlot(),
      ],
    );
  }
}
