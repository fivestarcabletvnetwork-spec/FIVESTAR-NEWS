import 'package:flutter/material.dart';
import '../core/l10n/app_localizations.dart';
import '../models/news_models.dart';
import '../widgets/category_chips_bar.dart';
import '../widgets/district_taluka_filter.dart';
import '../widgets/news_cards.dart';

class NewsScreen extends StatelessWidget {
  final AppLanguage language;
  final String selectedDistrict;
  final String selectedTaluka;
  final String selectedCategory;
  final List<NewsArticle> articles;
  final ValueChanged<String> onDistrictChanged;
  final ValueChanged<String> onTalukaChanged;
  final ValueChanged<String> onCategorySelected;
  final ValueChanged<NewsArticle> onArticleTap;

  const NewsScreen({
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
  });

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        Text(
          AppStrings.get(language, 'nav_news'),
          style: Theme.of(context).textTheme.headlineMedium,
        ),
        const SizedBox(height: 12),
        DistrictTalukaFilterCard(
          language: language,
          selectedDistrict: selectedDistrict,
          selectedTaluka: selectedTaluka,
          onDistrictChanged: onDistrictChanged,
          onTalukaChanged: onTalukaChanged,
        ),
        const SizedBox(height: 12),
        CategoryChipsBar(
          language: language,
          selectedCategory: selectedCategory,
          onCategorySelected: onCategorySelected,
        ),
        const SizedBox(height: 16),
        ...articles.map(
          (article) => Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: CompactNewsRowCard(
              article: article,
              language: language,
              onTap: () => onArticleTap(article),
            ),
          ),
        ),
      ],
    );
  }
}
