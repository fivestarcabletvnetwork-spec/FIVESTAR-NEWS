# Fivestar News — Flutter Android Application

This directory contains the modular Flutter Android implementation converted from the Google Stitch design (`design/Home___Breaking_News__Android_.html`), preserving the exact Red & White theme (`#D71920`, `#AE0011`, `#FFFFFF`, `#F5F5F5`), original Fivestar News Gujarati logo, and Gujarati / Hindi / English localization.

## Project Structure
- `lib/main.dart` — App bootstrap, Firebase init, and 5-tab bottom navigation shell (`Home`, `News`, `Videos`, `Live TV`, `More`).
- `lib/core/theme/app_theme.dart` — Stitch color & typography tokens (`Gelasio` + `Lato`).
- `lib/core/l10n/app_localizations.dart` — Gujarati (`ગુ`), Hindi (`हि`), and English (`EN`) strings.
- `lib/core/constants/locations_data.dart` — Gujarat District → Taluka hierarchy.
- `lib/models/news_models.dart` — Article, Video, Sponsored Ad, and Role (`admin`, `reporter`, `reader`) models.
- `lib/services/firebase_service.dart` — Firebase Auth & Cloud Firestore repository wired to database `ai-studio-27009ee5-fcc7-4973-a8a7-dbbe9d841346`.
- `lib/widgets/` — Reusable `FivestarAppHeader`, `DistrictTalukaFilterCard`, `CategoryChipsBar`, `FeaturedStoryCard`, `CompactNewsRowCard`, `SponsoredAdCard`, `AdMobBannerSlot`.
- `lib/screens/` — `HomeScreen`, `NewsScreen`, `VideosScreen`, `LiveTvScreen`, `MoreScreen`, `AuthDeskScreen`, `ArticleDetailScreen`.

## Running on Android
1. Download `google-services.json` for Firebase project `cybernetic-courier-b6t0w` and place it in `android/app/google-services.json`.
2. Run `flutter pub get`.
3. Run `flutter run`.
