import 'package:flutter/material.dart';
import '../core/constants/locations_data.dart';
import '../core/l10n/app_localizations.dart';
import '../core/theme/app_theme.dart';

class DistrictTalukaFilterCard extends StatelessWidget {
  final AppLanguage language;
  final String selectedDistrict;
  final String selectedTaluka;
  final ValueChanged<String> onDistrictChanged;
  final ValueChanged<String> onTalukaChanged;

  const DistrictTalukaFilterCard({
    super.key,
    required this.language,
    required this.selectedDistrict,
    required this.selectedTaluka,
    required this.onDistrictChanged,
    required this.onTalukaChanged,
  });

  @override
  Widget build(BuildContext context) {
    final currentDist = gujaratDistricts.firstWhere(
      (d) => d.id == selectedDistrict,
      orElse: () => gujaratDistricts.first,
    );

    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: FivestarColors.lightSurface,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: FivestarColors.lightOutlineVariant),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  const Icon(
                    Icons.location_on_outlined,
                    size: 18,
                    color: FivestarColors.brandRed,
                  ),
                  const SizedBox(width: 4),
                  Text(
                    AppStrings.get(language, 'location_title'),
                    style: Theme.of(context).textTheme.titleSmall,
                  ),
                ],
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: FivestarColors.lightSecondaryContainer,
                  borderRadius: BorderRadius.circular(999),
                ),
                child: Text(
                  AppStrings.get(language, 'state_pill'),
                  style: const TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: FivestarColors.lightOnSecondaryContainer,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      AppStrings.get(language, 'district'),
                      style: const TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        color: FivestarColors.lightOnSurfaceVariant,
                      ),
                    ),
                    const SizedBox(height: 4),
                    _StyledDropdown(
                      value: selectedDistrict,
                      items: gujaratDistricts
                          .map((d) => DropdownMenuItem(
                                value: d.id,
                                child: Text(
                                  d.label.of(language),
                                  overflow: TextOverflow.ellipsis,
                                ),
                              ))
                          .toList(),
                      onChanged: (v) {
                        if (v != null) onDistrictChanged(v);
                      },
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      AppStrings.get(language, 'taluka'),
                      style: const TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        color: FivestarColors.lightOnSurfaceVariant,
                      ),
                    ),
                    const SizedBox(height: 4),
                    _StyledDropdown(
                      value: currentDist.talukas.any((t) => t.id == selectedTaluka)
                          ? selectedTaluka
                          : currentDist.talukas.first.id,
                      items: currentDist.talukas
                          .map((t) => DropdownMenuItem(
                                value: t.id,
                                child: Text(
                                  t.label.of(language),
                                  overflow: TextOverflow.ellipsis,
                                ),
                              ))
                          .toList(),
                      onChanged: (v) {
                        if (v != null) onTalukaChanged(v);
                      },
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _StyledDropdown extends StatelessWidget {
  final String value;
  final List<DropdownMenuItem<String>> items;
  final ValueChanged<String?> onChanged;

  const _StyledDropdown({
    required this.value,
    required this.items,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 38,
      padding: const EdgeInsets.symmetric(horizontal: 10),
      decoration: BoxDecoration(
        color: FivestarColors.lightSurfaceLow,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: FivestarColors.lightOutlineVariant),
      ),
      child: DropdownButtonHideUnderline(
        child: DropdownButton<String>(
          value: value,
          isExpanded: true,
          style: const TextStyle(
            fontSize: 13,
            color: FivestarColors.lightOnSurface,
          ),
          items: items,
          onChanged: onChanged,
        ),
      ),
    );
  }
}
