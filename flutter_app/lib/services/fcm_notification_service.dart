import 'dart:async';
import 'dart:ui';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import '../core/l10n/app_localizations.dart';

/// Top-level background handler required by Firebase Cloud Messaging on Android.
@pragma('vm:entry-point')
Future<void> firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  try {
    await Firebase.initializeApp();
  } catch (_) {}
  debugPrint(
    'Fivestar FCM background alert: ${message.messageId} | data=${message.data}',
  );
}

class BreakingAlertPayload {
  final String title;
  final String body;
  final String? articleId;
  final String? districtId;

  const BreakingAlertPayload({
    required this.title,
    required this.body,
    this.articleId,
    this.districtId,
  });
}

class FcmNotificationService {
  FcmNotificationService._();
  static final FcmNotificationService instance = FcmNotificationService._();

  static const String breakingChannelId = 'fivestar_breaking_news';
  static const String breakingChannelName = 'Gujarat Breaking News';
  static const String breakingChannelDesc =
      'Instant breaking news alerts from Fivestar News across Gujarat districts.';
  static const String breakingTopic = 'breaking_gujarat';

  final FlutterLocalNotificationsPlugin _localNotifications =
      FlutterLocalNotificationsPlugin();

  bool _initialized = false;
  String? _currentDistrictTopic;
  String? _currentLangTopic;
  String? _fcmToken;

  String? get fcmToken => _fcmToken;

  Future<void> initialize({
    required AppLanguage initialLanguage,
    required String initialDistrict,
    required bool breakingAlertsEnabled,
    required ValueChanged<BreakingAlertPayload> onForegroundAlert,
    required ValueChanged<String> onOpenArticleById,
  }) async {
    if (_initialized) return;
    _initialized = true;

    try {
      final messaging = FirebaseMessaging.instance;

      // 1. Request runtime notification permission (Android 13+ / iOS)
      await messaging.requestPermission(
        alert: true,
        badge: true,
        sound: true,
        provisional: false,
      );

      // 2. Configure high-importance Android Breaking News channel
      const androidInit = AndroidInitializationSettings('@mipmap/ic_launcher');
      const initSettings = InitializationSettings(android: androidInit);
      await _localNotifications.initialize(
        initSettings,
        onDidReceiveNotificationResponse: (details) {
          final articleId = details.payload;
          if (articleId != null && articleId.isNotEmpty) {
            onOpenArticleById(articleId);
          }
        },
      );

      const channel = AndroidNotificationChannel(
        breakingChannelId,
        breakingChannelName,
        description: breakingChannelDesc,
        importance: Importance.max,
        playSound: true,
        enableVibration: true,
        enableLights: true,
        ledColor: Color(0xFFD71920),
      );

      await _localNotifications
          .resolvePlatformSpecificImplementation<
              AndroidFlutterLocalNotificationsPlugin>()
          ?.createNotificationChannel(channel);

      // 3. Subscribe to Gujarat Breaking News, language, and district topics
      if (breakingAlertsEnabled) {
        await messaging.subscribeToTopic(breakingTopic);
      }
      await syncLanguageTopic(initialLanguage);
      await syncDistrictTopic(initialDistrict, enabled: breakingAlertsEnabled);

      // 4. Retrieve device FCM registration token
      _fcmToken = await messaging.getToken();
      messaging.onTokenRefresh.listen((token) {
        _fcmToken = token;
      });

      // 5. Foreground messages -> show heads-up notification & in-app alert banner
      FirebaseMessaging.onMessage.listen((RemoteMessage message) {
        final title = message.notification?.title ??
            (message.data['title'] as String?) ??
            'Fivestar Breaking News';
        final body = message.notification?.body ??
            (message.data['body'] as String?) ??
            '';
        final articleId = message.data['articleId'] as String?;
        final districtId = message.data['districtId'] as String?;

        _showLocalHeadsUpNotification(
          id: message.hashCode,
          title: title,
          body: body,
          articleId: articleId,
        );

        onForegroundAlert(
          BreakingAlertPayload(
            title: title,
            body: body,
            articleId: articleId,
            districtId: districtId,
          ),
        );
      });

      // 6. Tapped from background state -> open linked article
      FirebaseMessaging.onMessageOpenedApp.listen((RemoteMessage message) {
        final articleId = message.data['articleId'] as String?;
        if (articleId != null && articleId.isNotEmpty) {
          onOpenArticleById(articleId);
        }
      });

      // 7. Launched from terminated state via notification tap
      final initialMessage = await messaging.getInitialMessage();
      final initialArticleId = initialMessage?.data['articleId'] as String?;
      if (initialArticleId != null && initialArticleId.isNotEmpty) {
        onOpenArticleById(initialArticleId);
      }
    } catch (e) {
      debugPrint('FCM initialization skipped (Firebase config pending): $e');
    }
  }

  Future<void> _showLocalHeadsUpNotification({
    required int id,
    required String title,
    required String body,
    String? articleId,
  }) async {
    const androidDetails = AndroidNotificationDetails(
      breakingChannelId,
      breakingChannelName,
      channelDescription: breakingChannelDesc,
      importance: Importance.max,
      priority: Priority.high,
      color: Color(0xFFD71920),
      ticker: 'Fivestar Breaking News',
    );
    const details = NotificationDetails(android: androidDetails);
    await _localNotifications.show(id, title, body, details, payload: articleId);
  }

  Future<void> setBreakingAlertsEnabled(bool enabled, String districtId) async {
    try {
      final messaging = FirebaseMessaging.instance;
      if (enabled) {
        await messaging.subscribeToTopic(breakingTopic);
      } else {
        await messaging.unsubscribeFromTopic(breakingTopic);
      }
      await syncDistrictTopic(districtId, enabled: enabled);
    } catch (e) {
      debugPrint('Failed to update breaking alert topic: $e');
    }
  }

  Future<void> syncDistrictTopic(String districtId, {required bool enabled}) async {
    try {
      final messaging = FirebaseMessaging.instance;
      if (_currentDistrictTopic != null) {
        await messaging.unsubscribeFromTopic(_currentDistrictTopic!);
        _currentDistrictTopic = null;
      }
      if (enabled && districtId != 'all') {
        final topic = 'district_$districtId';
        await messaging.subscribeToTopic(topic);
        _currentDistrictTopic = topic;
      }
    } catch (e) {
      debugPrint('Failed to sync district FCM topic: $e');
    }
  }

  Future<void> syncLanguageTopic(AppLanguage language) async {
    try {
      final messaging = FirebaseMessaging.instance;
      if (_currentLangTopic != null) {
        await messaging.unsubscribeFromTopic(_currentLangTopic!);
      }
      final nextTopic = 'lang_${language.name}';
      await messaging.subscribeToTopic(nextTopic);
      _currentLangTopic = nextTopic;
    } catch (e) {
      debugPrint('Failed to sync language FCM topic: $e');
    }
  }
}
