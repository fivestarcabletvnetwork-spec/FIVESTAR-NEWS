import 'package:flutter/material.dart';
import 'package:share_plus/share_plus.dart';
import '../core/l10n/app_localizations.dart';
import '../core/theme/app_theme.dart';
import '../models/news_models.dart';

class ArticleDetailScreen extends StatelessWidget {
  final NewsArticle article;
  final AppLanguage language;

  const ArticleDetailScreen({
    super.key,
    required this.article,
    required this.language,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: FivestarColors.lightSurface,
        foregroundColor: FivestarColors.lightOnSurface,
        elevation: 0,
        title: Text(
          article.location.of(language),
          style: const TextStyle(
            fontSize: 14,
            fontWeight: FontWeight.w700,
            color: FivestarColors.brandRed,
          ),
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.share),
            onPressed: () {
              Share.share('${article.title.of(language)} — Fivestar News');
            },
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Text(
            article.title.of(language),
            style: Theme.of(context).textTheme.headlineMedium,
          ),
          const SizedBox(height: 8),
          Text(
            article.meta.of(language),
            style: const TextStyle(
              fontSize: 13,
              color: FivestarColors.lightOutline,
            ),
          ),
          const SizedBox(height: 14),
          ClipRRect(
            borderRadius: BorderRadius.circular(12),
            child: Image.network(
              article.imageUrl,
              height: 220,
              width: double.infinity,
              fit: BoxFit.cover,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            article.summary.of(language),
            style: Theme.of(context).textTheme.titleMedium,
          ),
          const SizedBox(height: 12),
          Text(
            article.body.of(language),
            style: Theme.of(context).textTheme.bodyMedium?.copyWith(height: 1.65),
          ),
        ],
      ),
    );
  }
}
