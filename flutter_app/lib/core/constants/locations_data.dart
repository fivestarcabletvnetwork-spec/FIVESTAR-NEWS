import '../l10n/app_localizations.dart';

class TalukaItem {
  final String id;
  final LocalizedText label;

  const TalukaItem({required this.id, required this.label});
}

class DistrictItem {
  final String id;
  final LocalizedText label;
  final List<TalukaItem> talukas;

  const DistrictItem({
    required this.id,
    required this.label,
    required this.talukas,
  });
}

const List<DistrictItem> gujaratDistricts = [
  DistrictItem(
    id: 'all',
    label: LocalizedText(gu: 'બધા જિલ્લા', hi: 'सभी जिले', en: 'All Districts'),
    talukas: [
      TalukaItem(
        id: 'all',
        label: LocalizedText(gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas'),
      ),
    ],
  ),
  DistrictItem(
    id: 'porbandar',
    label: LocalizedText(gu: 'પોરબંદર', hi: 'पोरबंदर', en: 'Porbandar'),
    talukas: [
      TalukaItem(id: 'all', label: LocalizedText(gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas')),
      TalukaItem(id: 'porbandar_t', label: LocalizedText(gu: 'પોરબંદર', hi: 'पोरबंदर', en: 'Porbandar')),
      TalukaItem(id: 'ranavav', label: LocalizedText(gu: 'રાણાવાવ', hi: 'राणावाव', en: 'Ranavav')),
      TalukaItem(id: 'kutiyana', label: LocalizedText(gu: 'કુતિયાણા', hi: 'कुतियाणा', en: 'Kutiyana')),
    ],
  ),
  DistrictItem(
    id: 'dwarka',
    label: LocalizedText(gu: 'દેવભૂમિ દ્વારકા', hi: 'देवभूमि द्वारका', en: 'Devbhumi Dwarka'),
    talukas: [
      TalukaItem(id: 'all', label: LocalizedText(gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas')),
      TalukaItem(id: 'khambhalia', label: LocalizedText(gu: 'ખંભાળિયા', hi: 'खंभालिया', en: 'Khambhalia')),
      TalukaItem(id: 'okhamandal', label: LocalizedText(gu: 'ઓખામંડળ', hi: 'ओखामंडल', en: 'Okhamandal')),
      TalukaItem(id: 'kalyanpur', label: LocalizedText(gu: 'કલ્યાણપુર', hi: 'कल्याणपुर', en: 'Kalyanpur')),
      TalukaItem(id: 'bhanvad', label: LocalizedText(gu: 'ભાણવડ', hi: 'भाणवड', en: 'Bhanvad')),
    ],
  ),
  DistrictItem(
    id: 'jamnagar',
    label: LocalizedText(gu: 'જામનગર', hi: 'जामनगर', en: 'Jamnagar'),
    talukas: [
      TalukaItem(id: 'all', label: LocalizedText(gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas')),
      TalukaItem(id: 'jamnagar_t', label: LocalizedText(gu: 'જામનગર', hi: 'जामनगर', en: 'Jamnagar')),
      TalukaItem(id: 'lalpur', label: LocalizedText(gu: 'લાલપુર', hi: 'लालपुर', en: 'Lalpur')),
      TalukaItem(id: 'kalavad', label: LocalizedText(gu: 'કાલાવડ', hi: 'कालावड', en: 'Kalavad')),
      TalukaItem(id: 'dhrol', label: LocalizedText(gu: 'ધ્રોલ', hi: 'ध्रोल', en: 'Dhrol')),
    ],
  ),
  DistrictItem(
    id: 'rajkot',
    label: LocalizedText(gu: 'રાજકોટ', hi: 'राजकोट', en: 'Rajkot'),
    talukas: [
      TalukaItem(id: 'all', label: LocalizedText(gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas')),
      TalukaItem(id: 'rajkot_t', label: LocalizedText(gu: 'રાજકોટ', hi: 'राजकोट', en: 'Rajkot')),
      TalukaItem(id: 'gondal', label: LocalizedText(gu: 'ગોંડલ', hi: 'गोंडल', en: 'Gondal')),
      TalukaItem(id: 'jetpur', label: LocalizedText(gu: 'જેતપુર', hi: 'जेतपुर', en: 'Jetpur')),
      TalukaItem(id: 'dhoraji', label: LocalizedText(gu: 'ધોરાજી', hi: 'धोराजी', en: 'Dhoraji')),
    ],
  ),
  DistrictItem(
    id: 'ahmedabad',
    label: LocalizedText(gu: 'અમદાવાદ', hi: 'अहमदाबाद', en: 'Ahmedabad'),
    talukas: [
      TalukaItem(id: 'all', label: LocalizedText(gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas')),
      TalukaItem(id: 'ahmedabad_city', label: LocalizedText(gu: 'અમદાવાદ શહેર', hi: 'अहमदाबाद शहर', en: 'Ahmedabad City')),
      TalukaItem(id: 'daskroi', label: LocalizedText(gu: 'દસ્ક્રોઈ', hi: 'दसक्रोई', en: 'Daskroi')),
      TalukaItem(id: 'sanand', label: LocalizedText(gu: 'સાણંદ', hi: 'साणंद', en: 'Sanand')),
      TalukaItem(id: 'dholka', label: LocalizedText(gu: 'ધોળકા', hi: 'धोलका', en: 'Dholka')),
    ],
  ),
  DistrictItem(
    id: 'surat',
    label: LocalizedText(gu: 'સુરત', hi: 'सूरत', en: 'Surat'),
    talukas: [
      TalukaItem(id: 'all', label: LocalizedText(gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas')),
      TalukaItem(id: 'surat_city', label: LocalizedText(gu: 'સુરત શહેર', hi: 'सूरत शहर', en: 'Surat City')),
      TalukaItem(id: 'choryasi', label: LocalizedText(gu: 'ચોર્યાસી', hi: 'चोरयासी', en: 'Choryasi')),
      TalukaItem(id: 'olpad', label: LocalizedText(gu: 'ઓલપાડ', hi: 'ओलपाड', en: 'Olpad')),
      TalukaItem(id: 'bardoli', label: LocalizedText(gu: 'બારડોલી', hi: 'बारडोली', en: 'Bardoli')),
    ],
  ),
  DistrictItem(
    id: 'kutch',
    label: LocalizedText(gu: 'કચ્છ', hi: 'कच्छ', en: 'Kutch'),
    talukas: [
      TalukaItem(id: 'all', label: LocalizedText(gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas')),
      TalukaItem(id: 'bhuj', label: LocalizedText(gu: 'ભુજ', hi: 'भुज', en: 'Bhuj')),
      TalukaItem(id: 'gandhidham', label: LocalizedText(gu: 'ગાંધીધામ', hi: 'गांधीधाम', en: 'Gandhidham')),
      TalukaItem(id: 'anjar', label: LocalizedText(gu: 'અંજાર', hi: 'अंजार', en: 'Anjar')),
      TalukaItem(id: 'mandvi', label: LocalizedText(gu: 'માંડવી', hi: 'मांडवी', en: 'Mandvi')),
    ],
  ),
  DistrictItem(
    id: 'vadodara',
    label: LocalizedText(gu: 'વડોદરા', hi: 'वडोदरा', en: 'Vadodara'),
    talukas: [
      TalukaItem(id: 'all', label: LocalizedText(gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas')),
      TalukaItem(id: 'vadodara_t', label: LocalizedText(gu: 'વડોદરા', hi: 'वडोदरा', en: 'Vadodara')),
      TalukaItem(id: 'savli', label: LocalizedText(gu: 'સાવલી', hi: 'सावली', en: 'Savli')),
      TalukaItem(id: 'padra', label: LocalizedText(gu: 'પાદરા', hi: 'पादरा', en: 'Padra')),
      TalukaItem(id: 'karjan', label: LocalizedText(gu: 'કરજણ', hi: 'करजण', en: 'Karjan')),
    ],
  ),
];
