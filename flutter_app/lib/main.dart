import 'package:firebase_auth/firebase_auth.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/material.dart';
import 'core/l10n/app_localizations.dart';
import 'core/theme/app_theme.dart';
import 'models/news_models.dart';
import 'screens/article_detail_screen.dart';
import 'screens/home_screen.dart';
import 'screens/live_tv_screen.dart';
import 'screens/more_screen.dart';
import 'screens/news_screen.dart';
import 'screens/videos_screen.dart';
import 'services/fcm_notification_service.dart';
import 'services/firebase_service.dart';
import 'widgets/fivestar_app_bar.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  try {
    await Firebase.initializeApp();
    FirebaseMessaging.onBackgroundMessage(firebaseMessagingBackgroundHandler);
  } catch (_) {
    // Runs seamlessly with bundled regional edition until google-services.json is placed in android/app/
  }
  runApp(const FivestarNewsApp());
}

class FivestarNewsApp extends StatelessWidget {
  const FivestarNewsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Fivestar News',
      debugShowCheckedModeBanner: false,
      theme: FivestarTheme.lightTheme(),
      home: const FivestarMainShell(),
    );
  }
}

class FivestarMainShell extends StatefulWidget {
  const FivestarMainShell({super.key});

  @override
  State<FivestarMainShell> createState() => _FivestarMainShellState();
}

class _FivestarMainShellState extends State<FivestarMainShell> {
  final _firebaseService = FivestarFirebaseService();

  int _tabIndex = 0;
  AppLanguage _language = AppLanguage.gu;
  String _selectedDistrict = 'porbandar';
  String _selectedTaluka = 'all';
  String _selectedCategory = 'all';
  bool _breakingAlertsEnabled = true;
  int _unreadNotifications = 4;
  List<NewsArticle> _articles = FivestarFirebaseService.bundledStitchArticles;
  UserRole _userRole = UserRole.reader;
  String? _userEmail;

  @override
  void initState() {
    super.initState();
    _refreshData();
    _initFcm();
  }

  Future<void> _initFcm() async {
    await FcmNotificationService.instance.initialize(
      initialLanguage: _language,
      initialDistrict: _selectedDistrict,
      breakingAlertsEnabled: _breakingAlertsEnabled,
      onForegroundAlert: (alert) {
        if (!mounted) return;
        setState(() => _unreadNotifications += 1);
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            backgroundColor: FivestarColors.brandRed,
            behavior: SnackBarBehavior.floating,
            content: Text(
              '${alert.title}${alert.body.isNotEmpty ? ' — ${alert.body}' : ''}',
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
            action: alert.articleId != null
                ? SnackBarAction(
                    label: 'OPEN',
                    textColor: Colors.white,
                    onPressed: () => _openArticleById(alert.articleId!),
                  )
                : null,
          ),
        );
      },
      onOpenArticleById: _openArticleById,
    );
  }

  Future<void> _refreshData() async {
    final loaded = await _firebaseService.fetchPublishedArticles();
    User? current;
    try {
      current = FirebaseAuth.instance.currentUser;
    } catch (_) {}
    final role = await _firebaseService.resolveRole(current);
    if (!mounted) return;
    setState(() {
      _articles = loaded;
      _userRole = role;
      _userEmail = current?.email;
    });
  }

  void _openArticleById(String articleId) {
    final match = _articles.firstWhere(
      (a) => a.id == articleId,
      orElse: () => _articles.first,
    );
    _openArticle(match);
  }

  void _handleLanguageChanged(AppLanguage lang) {
    setState(() => _language = lang);
    FcmNotificationService.instance.syncLanguageTopic(lang);
  }

  void _handleDistrictChanged(String districtId) {
    setState(() {
      _selectedDistrict = districtId;
      _selectedTaluka = 'all';
    });
    FcmNotificationService.instance.syncDistrictTopic(
      districtId,
      enabled: _breakingAlertsEnabled,
    );
  }

  void _handleBreakingAlertsToggle(bool enabled) {
    setState(() => _breakingAlertsEnabled = enabled);
    FcmNotificationService.instance.setBreakingAlertsEnabled(
      enabled,
      _selectedDistrict,
    );
  }

  List<NewsArticle> get _filteredArticles {
    final byCat = _articles
        .where((a) => _selectedCategory == 'all' || a.category == _selectedCategory)
        .toList();
    if (_selectedDistrict == 'all') return byCat;
    final matched = byCat.where((a) {
      final dOk = a.districtId == _selectedDistrict;
      final tOk = _selectedTaluka == 'all' || a.talukaId == _selectedTaluka;
      return dOk && tOk;
    }).toList();
    return matched.isNotEmpty
        ? [...matched, ...byCat.where((a) => !matched.contains(a))]
        : byCat;
  }

  void _openArticle(NewsArticle article) {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => ArticleDetailScreen(
          article: article,
          language: _language,
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final screens = [
      HomeScreen(
        language: _language,
        selectedDistrict: _selectedDistrict,
        selectedTaluka: _selectedTaluka,
        selectedCategory: _selectedCategory,
        articles: _filteredArticles,
        onDistrictChanged: _handleDistrictChanged,
        onTalukaChanged: (t) => setState(() => _selectedTaluka = t),
        onCategorySelected: (c) => setState(() => _selectedCategory = c),
        onArticleTap: _openArticle,
        onViewAllTap: () => setState(() => _tabIndex = 1),
      ),
      NewsScreen(
        language: _language,
        selectedDistrict: _selectedDistrict,
        selectedTaluka: _selectedTaluka,
        selectedCategory: _selectedCategory,
        articles: _filteredArticles,
        onDistrictChanged: _handleDistrictChanged,
        onTalukaChanged: (t) => setState(() => _selectedTaluka = t),
        onCategorySelected: (c) => setState(() => _selectedCategory = c),
        onArticleTap: _openArticle,
      ),
      VideosScreen(language: _language),
      LiveTvScreen(language: _language),
      MoreScreen(
        language: _language,
        role: _userRole,
        userEmail: _userEmail,
        selectedDistrict: _selectedDistrict,
        breakingAlertsEnabled: _breakingAlertsEnabled,
        onBreakingAlertsChanged: _handleBreakingAlertsToggle,
        onLanguageChanged: _handleLanguageChanged,
        onRefreshArticles: _refreshData,
      ),
    ];

    return Scaffold(
      body: Column(
        children: [
          FivestarAppHeader(
            language: _language,
            onLanguageChanged: _handleLanguageChanged,
            unreadNotifications: _unreadNotifications,
            onSearchTap: () => setState(() => _tabIndex = 1),
            onNotificationsTap: () {
              setState(() => _unreadNotifications = 0);
              if (_articles.isNotEmpty) _openArticle(_articles.first);
            },
          ),
          Expanded(
            child: IndexedStack(
              index: _tabIndex,
              children: screens,
            ),
          ),
        ],
      ),
      bottomNavigationBar: Container(
        decoration: const BoxDecoration(
          color: FivestarColors.lightSurface,
          border: Border(
            top: BorderSide(color: FivestarColors.lightOutlineVariant),
          ),
        ),
        child: BottomNavigationBar(
          currentIndex: _tabIndex,
          onTap: (idx) => setState(() => _tabIndex = idx),
          type: BottomNavigationBarType.fixed,
          backgroundColor: FivestarColors.lightSurface,
          selectedItemColor: FivestarColors.brandRed,
          unselectedItemColor: FivestarColors.lightOnSurfaceVariant,
          selectedLabelStyle: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700),
          unselectedLabelStyle: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700),
          elevation: 0,
          items: [
            BottomNavigationBarItem(
              icon: const Icon(Icons.home_outlined),
              activeIcon: const Icon(Icons.home),
              label: AppStrings.get(_language, 'nav_home'),
            ),
            BottomNavigationBarItem(
              icon: const Icon(Icons.newspaper_outlined),
              activeIcon: const Icon(Icons.newspaper),
              label: AppStrings.get(_language, 'nav_news'),
            ),
            BottomNavigationBarItem(
              icon: const Icon(Icons.play_circle_outline),
              activeIcon: const Icon(Icons.play_circle),
              label: AppStrings.get(_language, 'nav_videos'),
            ),
            BottomNavigationBarItem(
              icon: const Stack(
                clipBehavior: Clip.none,
                children: [
                  Icon(Icons.live_tv_outlined),
                  Positioned(
                    top: -2,
                    right: -3,
                    child: CircleAvatar(
                      radius: 4,
                      backgroundColor: FivestarColors.brandRed,
                    ),
                  ),
                ],
              ),
              activeIcon: const Icon(Icons.live_tv),
              label: AppStrings.get(_language, 'nav_livetv'),
            ),
            BottomNavigationBarItem(
              icon: const Icon(Icons.menu),
              label: AppStrings.get(_language, 'nav_more'),
            ),
          ],
        ),
      ),
    );
  }
}
