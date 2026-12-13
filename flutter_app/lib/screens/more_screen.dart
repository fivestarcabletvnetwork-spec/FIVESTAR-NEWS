import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../core/l10n/app_localizations.dart';
import '../core/theme/app_theme.dart';
import '../models/news_models.dart';
import '../services/fcm_notification_service.dart';
import 'auth_desk_screen.dart';

class MoreScreen extends StatelessWidget {
  final AppLanguage language;
  final UserRole role;
  final String? userEmail;
  final String selectedDistrict;
  final bool breakingAlertsEnabled;
  final ValueChanged<bool> onBreakingAlertsChanged;
  final ValueChanged<AppLanguage> onLanguageChanged;
  final VoidCallback onRefreshArticles;

  const MoreScreen({
    super.key,
    required this.language,
    required this.role,
    required this.userEmail,
    required this.selectedDistrict,
    required this.breakingAlertsEnabled,
    required this.onBreakingAlertsChanged,
    required this.onLanguageChanged,
    required this.onRefreshArticles,
  });

  @override
  Widget build(BuildContext context) {
    final activeTopics = [
      if (breakingAlertsEnabled) FcmNotificationService.breakingTopic,
      if (breakingAlertsEnabled && selectedDistrict != 'all')
        'district_$selectedDistrict',
      'lang_${language.name}',
    ];

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        Text(
          AppStrings.get(language, 'more_title'),
          style: Theme.of(context).textTheme.headlineMedium,
        ),
        const SizedBox(height: 12),

        // FCM Breaking News Push Notification Settings Card
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: FivestarColors.lightSurface,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: FivestarColors.lightOutlineVariant),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  const Icon(
                    Icons.notifications_active_outlined,
                    color: FivestarColors.brandRed,
                    size: 22,
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          AppStrings.get(language, 'breaking_alerts_title'),
                          style: Theme.of(context).textTheme.titleSmall,
                        ),
                        const SizedBox(height: 2),
                        Text(
                          AppStrings.get(language, 'breaking_alerts_desc'),
                          style: Theme.of(context).textTheme.bodySmall,
                        ),
                      ],
                    ),
                  ),
                  Switch(
                    value: breakingAlertsEnabled,
                    activeColor: FivestarColors.brandRed,
                    onChanged: onBreakingAlertsChanged,
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Text(
                'Topics: ${activeTopics.join(' · ')}',
                style: const TextStyle(
                  fontSize: 11,
                  color: FivestarColors.lightOutline,
                  fontWeight: FontWeight.w600,
                ),
              ),
              if (FcmNotificationService.instance.fcmToken != null) ...[
                const SizedBox(height: 6),
                Align(
                  alignment: Alignment.centerLeft,
                  child: TextButton.icon(
                    style: TextButton.styleFrom(
                      padding: EdgeInsets.zero,
                      minimumSize: const Size(0, 32),
                    ),
                    onPressed: () {
                      final token = FcmNotificationService.instance.fcmToken!;
                      Clipboard.setData(ClipboardData(text: token));
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('FCM device token copied')),
                      );
                    },
                    icon: const Icon(Icons.copy, size: 14, color: FivestarColors.lightPrimary),
                    label: const Text(
                      'Copy FCM Test Token',
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: FivestarColors.lightPrimary,
                      ),
                    ),
                  ),
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: 14),

        // Admin & Reporter Authentication Entry Card
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: FivestarColors.lightSurface,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: FivestarColors.lightOutlineVariant),
          ),
          child: Row(
            children: [
              const CircleAvatar(
                backgroundColor: FivestarColors.lightSecondaryContainer,
                child: Icon(Icons.admin_panel_settings, color: FivestarColors.brandRed),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      AppStrings.get(language, 'admin_desk'),
                      style: Theme.of(context).textTheme.titleSmall,
                    ),
                    const SizedBox(height: 2),
                    Text(
                      userEmail != null
                          ? '$userEmail (${role.name.toUpperCase()})'
                          : 'Firebase Admin & Reporter Login',
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                  ],
                ),
              ),
              ElevatedButton(
                style: ElevatedButton.styleFrom(
                  backgroundColor: FivestarColors.brandRed,
                  foregroundColor: Colors.white,
                ),
                onPressed: () {
                  Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => AuthDeskScreen(
                        language: language,
                        onArticleSaved: onRefreshArticles,
                      ),
                    ),
                  );
                },
                child: Text(userEmail != null ? 'Open' : 'Login'),
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),

        // Language Selection Card
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: FivestarColors.lightSurface,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: FivestarColors.lightOutlineVariant),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Language / ભાષા', style: Theme.of(context).textTheme.titleSmall),
              const SizedBox(height: 10),
              Wrap(
                spacing: 8,
                children: AppLanguage.values.map((lang) {
                  final active = lang == language;
                  return ChoiceChip(
                    label: Text(lang.displayName),
                    selected: active,
                    selectedColor: FivestarColors.brandRed,
                    labelStyle: TextStyle(
                      color: active ? Colors.white : FivestarColors.lightOnSurface,
                      fontWeight: FontWeight.w700,
                    ),
                    onSelected: (_) => onLanguageChanged(lang),
                  );
                }).toList(),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
