import 'package:flutter/material.dart';
import '../core/l10n/app_localizations.dart';
import '../core/theme/app_theme.dart';
import '../services/firebase_service.dart';

/// Exact Stitch Sticky App Header (White background preserving Fivestar News logo) + Red Breaking Bar
class FivestarAppHeader extends StatelessWidget {
  final AppLanguage language;
  final ValueChanged<AppLanguage> onLanguageChanged;
  final VoidCallback onSearchTap;
  final VoidCallback onNotificationsTap;
  final int unreadNotifications;

  const FivestarAppHeader({
    super.key,
    required this.language,
    required this.onLanguageChanged,
    required this.onSearchTap,
    required this.onNotificationsTap,
    this.unreadNotifications = 4,
  });

  @override
  Widget build(BuildContext context) {
    return Material(
      color: FivestarColors.lightSurface,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            decoration: const BoxDecoration(
              color: FivestarColors.lightSurface,
              border: Border(
                bottom: BorderSide(color: FivestarColors.lightOutlineVariant),
              ),
            ),
            child: SafeArea(
              bottom: false,
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Image.network(
                    FivestarFirebaseService.logoUrl,
                    height: 44,
                    fit: BoxFit.contain,
                    errorBuilder: (_, __, ___) => const Text(
                      'FIVESTAR NEWS',
                      style: TextStyle(
                        color: FivestarColors.brandRed,
                        fontWeight: FontWeight.w800,
                        fontSize: 16,
                      ),
                    ),
                  ),
                  Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      // 3-Language Switcher Pill Group (ગુ / हि / EN)
                      Container(
                        padding: const EdgeInsets.all(3),
                        decoration: BoxDecoration(
                          color: FivestarColors.lightSurfaceContainer,
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: AppLanguage.values.map((lang) {
                            final active = lang == language;
                            return GestureDetector(
                              onTap: () => onLanguageChanged(lang),
                              child: Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 8,
                                  vertical: 4,
                                ),
                                decoration: BoxDecoration(
                                  color: active
                                      ? FivestarColors.brandRed
                                      : Colors.transparent,
                                  borderRadius: BorderRadius.circular(999),
                                ),
                                child: Text(
                                  lang.shortCode,
                                  style: TextStyle(
                                    fontSize: 11,
                                    fontWeight: FontWeight.w700,
                                    color: active
                                        ? FivestarColors.onBrandRed
                                        : FivestarColors.lightOnSurfaceVariant,
                                  ),
                                ),
                              ),
                            );
                          }).toList(),
                        ),
                      ),
                      const SizedBox(width: 6),
                      _CircularIconButton(
                        icon: Icons.search,
                        tooltip: 'Search',
                        onTap: onSearchTap,
                      ),
                      const SizedBox(width: 6),
                      Stack(
                        clipBehavior: Clip.none,
                        children: [
                          _CircularIconButton(
                            icon: Icons.notifications_outlined,
                            tooltip: 'Notifications',
                            onTap: onNotificationsTap,
                          ),
                          if (unreadNotifications > 0)
                            Positioned(
                              top: -2,
                              right: -2,
                              child: Container(
                                constraints: const BoxConstraints(minWidth: 16, minHeight: 16),
                                padding: const EdgeInsets.symmetric(horizontal: 4),
                                decoration: const BoxDecoration(
                                  color: FivestarColors.brandRed,
                                  shape: BoxShape.circle,
                                ),
                                alignment: Alignment.center,
                                child: Text(
                                  '$unreadNotifications',
                                  style: const TextStyle(
                                    color: Colors.white,
                                    fontSize: 10,
                                    fontWeight: FontWeight.w700,
                                  ),
                                ),
                              ),
                            ),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),

          // Red Breaking News Bar
          Container(
            width: double.infinity,
            color: FivestarColors.brandRed,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
            child: Row(
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: FivestarColors.lightSurface,
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Container(
                        width: 6,
                        height: 6,
                        decoration: const BoxDecoration(
                          color: FivestarColors.brandRed,
                          shape: BoxShape.circle,
                        ),
                      ),
                      const SizedBox(width: 4),
                      Text(
                        AppStrings.get(language, 'breaking'),
                        style: const TextStyle(
                          color: FivestarColors.brandRed,
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    AppStrings.get(language, 'breaking_ticker'),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      color: FivestarColors.onBrandRed,
                      fontSize: 13,
                    ),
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

class _CircularIconButton extends StatelessWidget {
  final IconData icon;
  final String tooltip;
  final VoidCallback onTap;

  const _CircularIconButton({
    required this.icon,
    required this.tooltip,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(999),
      child: Container(
        width: 36,
        height: 36,
        decoration: const BoxDecoration(
          color: FivestarColors.lightSurfaceLow,
          shape: BoxShape.circle,
        ),
        child: Icon(icon, size: 20, color: FivestarColors.lightOnSurface),
      ),
    );
  }
}
