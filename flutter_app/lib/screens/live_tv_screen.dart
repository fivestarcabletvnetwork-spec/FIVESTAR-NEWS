import 'package:flutter/material.dart';
import '../core/l10n/app_localizations.dart';
import '../core/theme/app_theme.dart';
import '../services/firebase_service.dart';

class LiveTvScreen extends StatefulWidget {
  final AppLanguage language;

  const LiveTvScreen({super.key, required this.language});

  @override
  State<LiveTvScreen> createState() => _LiveTvScreenState();
}

class _LiveTvScreenState extends State<LiveTvScreen> {
  bool _isPlaying = true;
  bool _isMuted = false;

  @override
  Widget build(BuildContext context) {
    final poster = FivestarFirebaseService.bundledStitchArticles.first.imageUrl;
    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        Text(
          AppStrings.get(widget.language, 'livetv_title'),
          style: Theme.of(context).textTheme.headlineMedium,
        ),
        const SizedBox(height: 12),
        Container(
          clipBehavior: Clip.antiAlias,
          decoration: BoxDecoration(
            color: FivestarColors.darkSurface,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: FivestarColors.lightOutlineVariant),
          ),
          child: AspectRatio(
            aspectRatio: 16 / 9,
            child: Stack(
              fit: StackFit.expand,
              children: [
                Opacity(
                  opacity: _isPlaying ? 0.9 : 0.45,
                  child: Image.network(poster, fit: BoxFit.cover),
                ),
                Positioned(
                  top: 12,
                  left: 12,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    decoration: BoxDecoration(
                      color: FivestarColors.brandRed,
                      borderRadius: BorderRadius.circular(4),
                    ),
                    child: const Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(Icons.circle, size: 8, color: Colors.white),
                        SizedBox(width: 4),
                        Text(
                          'LIVE 24×7',
                          style: TextStyle(
                            color: Colors.white,
                            fontSize: 11,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
                Positioned(
                  left: 12,
                  right: 12,
                  bottom: 12,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      IconButton.filled(
                        style: IconButton.styleFrom(backgroundColor: Colors.black54),
                        onPressed: () => setState(() => _isPlaying = !_isPlaying),
                        icon: Icon(
                          _isPlaying ? Icons.pause : Icons.play_arrow,
                          color: Colors.white,
                        ),
                      ),
                      IconButton.filled(
                        style: IconButton.styleFrom(backgroundColor: Colors.black54),
                        onPressed: () => setState(() => _isMuted = !_isMuted),
                        icon: Icon(
                          _isMuted ? Icons.volume_off : Icons.volume_up,
                          color: Colors.white,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: FivestarColors.lightSurface,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: FivestarColors.lightOutlineVariant),
          ),
          child: const Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Fivestar News Gujarati HD',
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                  color: FivestarColors.lightOnSurface,
                ),
              ),
              SizedBox(height: 6),
              Text(
                '08:00 AM • Morning Breaking Bulletin (Now Playing)\n09:30 AM • District Roundup: Porbandar to Surat\n11:00 AM • Krishi Samvad & Mandi Rates',
                style: TextStyle(
                  fontSize: 13,
                  height: 1.5,
                  color: FivestarColors.lightOnSurfaceVariant,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
