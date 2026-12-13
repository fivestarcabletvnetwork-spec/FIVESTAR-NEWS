import 'package:flutter/material.dart';
import 'package:share_plus/share_plus.dart';
import 'package:url_launcher/url_launcher.dart';
import '../core/l10n/app_localizations.dart';
import '../core/theme/app_theme.dart';
import '../models/news_models.dart';

class FeaturedStoryCard extends StatelessWidget {
  final NewsArticle article;
  final AppLanguage language;
  final VoidCallback onTap;

  const FeaturedStoryCard({
    super.key,
    required this.article,
    required this.language,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        clipBehavior: Clip.antiAlias,
        decoration: BoxDecoration(
          color: FivestarColors.lightSurface,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: FivestarColors.lightOutlineVariant),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Stack(
              children: [
                Image.network(
                  article.imageUrl,
                  width: double.infinity,
                  height: 192,
                  fit: BoxFit.cover,
                  errorBuilder: (_, __, ___) => Container(
                    height: 192,
                    color: FivestarColors.lightSurfaceContainer,
                    alignment: Alignment.center,
                    child: const Icon(Icons.newspaper, size: 36, color: FivestarColors.brandRed),
                  ),
                ),
                if (article.badge != null)
                  Positioned(
                    top: 12,
                    left: 12,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                      decoration: BoxDecoration(
                        color: FivestarColors.brandRed,
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: Text(
                        article.badge!.of(language),
                        style: const TextStyle(
                          color: FivestarColors.onBrandRed,
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                  ),
              ],
            ),
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    article.location.of(language),
                    style: const TextStyle(
                      color: FivestarColors.brandRed,
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    article.title.of(language),
                    style: Theme.of(context).textTheme.headlineMedium,
                  ),
                  const SizedBox(height: 8),
                  Text(
                    article.summary.of(language),
                    style: Theme.of(context).textTheme.bodyMedium,
                  ),
                  const SizedBox(height: 12),
                  const Divider(height: 1, color: FivestarColors.lightOutlineVariant),
                  const SizedBox(height: 8),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Text(
                          article.meta.of(language),
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 13,
                            color: FivestarColors.lightOutline,
                          ),
                        ),
                      ),
                      TextButton.icon(
                        onPressed: () {
                          Share.share('${article.title.of(language)} — Fivestar News');
                        },
                        icon: const Icon(Icons.share, size: 18, color: FivestarColors.lightPrimary),
                        label: Text(
                          AppStrings.get(language, 'share'),
                          style: const TextStyle(
                            color: FivestarColors.lightPrimary,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class CompactNewsRowCard extends StatelessWidget {
  final NewsArticle article;
  final AppLanguage language;
  final VoidCallback onTap;

  const CompactNewsRowCard({
    super.key,
    required this.article,
    required this.language,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: FivestarColors.lightSurface,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: FivestarColors.lightOutlineVariant),
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    article.location.of(language),
                    style: const TextStyle(
                      color: FivestarColors.lightPrimary,
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    article.title.of(language),
                    style: Theme.of(context).textTheme.titleSmall,
                  ),
                  const SizedBox(height: 6),
                  Text(
                    article.meta.of(language),
                    style: const TextStyle(
                      fontSize: 12,
                      color: FivestarColors.lightOutline,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 12),
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.network(
                article.imageUrl,
                width: 96,
                height: 80,
                fit: BoxFit.cover,
                errorBuilder: (_, __, ___) => Container(
                  width: 96,
                  height: 80,
                  color: FivestarColors.lightSurfaceContainer,
                  child: const Icon(Icons.image_not_supported_outlined),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class SponsoredAdCard extends StatelessWidget {
  final SponsoredAdModel ad;
  final AppLanguage language;

  const SponsoredAdCard({
    super.key,
    required this.ad,
    required this.language,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: FivestarColors.lightSurface,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: FivestarColors.lightOutlineVariant),
      ),
      child: Column(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            decoration: const BoxDecoration(
              color: FivestarColors.lightSurfaceLow,
              border: Border(
                bottom: BorderSide(color: FivestarColors.lightOutlineVariant),
              ),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  AppStrings.get(language, 'sponsored'),
                  style: const TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: FivestarColors.lightOnSurfaceVariant,
                  ),
                ),
                const Text(
                  'LOCAL AD',
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w600,
                    color: FivestarColors.lightOnSurfaceVariant,
                  ),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                ClipRRect(
                  borderRadius: BorderRadius.circular(8),
                  child: Image.network(
                    ad.imageUrl,
                    width: 96,
                    height: 80,
                    fit: BoxFit.cover,
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        ad.title.of(language),
                        style: Theme.of(context).textTheme.titleSmall,
                      ),
                      const SizedBox(height: 4),
                      Text(
                        ad.description.of(language),
                        style: Theme.of(context).textTheme.bodySmall,
                      ),
                      const SizedBox(height: 8),
                      ElevatedButton.icon(
                        style: ElevatedButton.styleFrom(
                          backgroundColor: FivestarColors.lightPrimary,
                          foregroundColor: Colors.white,
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                          minimumSize: const Size(0, 32),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(8),
                          ),
                        ),
                        onPressed: () {
                          launchUrl(Uri.parse(ad.whatsappUrl), mode: LaunchMode.externalApplication);
                        },
                        icon: const Icon(Icons.chat_bubble_outline, size: 14),
                        label: Text(
                          AppStrings.get(language, 'ad_cta'),
                          style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class AdMobBannerSlot extends StatelessWidget {
  const AdMobBannerSlot({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: FivestarColors.lightSurfaceContainer,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: FivestarColors.lightOutlineVariant),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
                decoration: BoxDecoration(
                  color: FivestarColors.lightSurface,
                  borderRadius: BorderRadius.circular(4),
                  border: Border.all(color: FivestarColors.lightOutlineVariant),
                ),
                child: const Text(
                  'AD',
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.w700,
                    color: FivestarColors.lightOutline,
                  ),
                ),
              ),
              const SizedBox(width: 8),
              const Text(
                'Google AdMob Banner (320×50)',
                style: TextStyle(
                  fontSize: 13,
                  color: FivestarColors.lightOnSurfaceVariant,
                ),
              ),
            ],
          ),
          const Icon(Icons.info_outline, size: 18, color: FivestarColors.lightOutline),
        ],
      ),
    );
  }
}
