import 'package:flutter/material.dart';
import '../core/l10n/app_localizations.dart';
import '../core/theme/app_theme.dart';

class CategoryChipsBar extends StatelessWidget {
  final AppLanguage language;
  final String selectedCategory;
  final ValueChanged<String> onCategorySelected;

  const CategoryChipsBar({
    super.key,
    required this.language,
    required this.selectedCategory,
    required this.onCategorySelected,
  });

  static const _categories = [
    ('all', 'cat_all'),
    ('gujarat', 'cat_gujarat'),
    ('politics', 'cat_politics'),
    ('agri', 'cat_agri'),
    ('sports', 'cat_sports'),
  ];

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 38,
      child: ListView.separated(
        scrollDirection: Axis.horizontal,
        itemCount: _categories.length,
        separatorBuilder: (_, __) => const SizedBox(width: 8),
        itemBuilder: (context, index) {
          final (id, key) = _categories[index];
          final selected = id == selectedCategory;
          return GestureDetector(
            onTap: () => onCategorySelected(id),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
              decoration: BoxDecoration(
                color: selected
                    ? FivestarColors.brandRed
                    : FivestarColors.lightSurface,
                borderRadius: BorderRadius.circular(999),
                border: selected
                    ? null
                    : Border.all(color: FivestarColors.lightOutlineVariant),
              ),
              alignment: Alignment.center,
              child: Text(
                AppStrings.get(language, key),
                style: TextStyle(
                  fontSize: 14,
                  fontWeight: FontWeight.w700,
                  color: selected
                      ? FivestarColors.onBrandRed
                      : FivestarColors.lightOnSurface,
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}
