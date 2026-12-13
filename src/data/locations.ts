import { District } from '../types/news';

export const DISTRICTS: District[] = [
  {
    id: 'all',
    label: { gu: 'બધા જિલ્લા', hi: 'सभी जिले', en: 'All Districts' },
    talukas: [
      { id: 'all', label: { gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas' } },
    ],
  },
  {
    id: 'porbandar',
    label: { gu: 'પોરબંદર', hi: 'पोरबंदर', en: 'Porbandar' },
    talukas: [
      { id: 'all', label: { gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas' } },
      { id: 'porbandar_t', label: { gu: 'પોરબંદર', hi: 'पोरबंदर', en: 'Porbandar' } },
      { id: 'ranavav', label: { gu: 'રાણાવાવ', hi: 'राणावाव', en: 'Ranavav' } },
      { id: 'kutiyana', label: { gu: 'કુતિયાણા', hi: 'कुतियाणा', en: 'Kutiyana' } },
    ],
  },
  {
    id: 'dwarka',
    label: { gu: 'દેવભૂમિ દ્વારકા', hi: 'देवभूमि द्वारका', en: 'Devbhumi Dwarka' },
    talukas: [
      { id: 'all', label: { gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas' } },
      { id: 'khambhalia', label: { gu: 'ખંભાળિયા', hi: 'खंभालिया', en: 'Khambhalia' } },
      { id: 'okhamandal', label: { gu: 'ઓખામંડળ', hi: 'ओखामंडल', en: 'Okhamandal' } },
      { id: 'kalyanpur', label: { gu: 'કલ્યાણપુર', hi: 'कल्याणपुर', en: 'Kalyanpur' } },
      { id: 'bhanvad', label: { gu: 'ભાણવડ', hi: 'भाणवड', en: 'Bhanvad' } },
    ],
  },
  {
    id: 'jamnagar',
    label: { gu: 'જામનગર', hi: 'जामनगर', en: 'Jamnagar' },
    talukas: [
      { id: 'all', label: { gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas' } },
      { id: 'jamnagar_t', label: { gu: 'જામનગર', hi: 'जामनगर', en: 'Jamnagar' } },
      { id: 'lalpur', label: { gu: 'લાલપુર', hi: 'लालपुर', en: 'Lalpur' } },
      { id: 'kalavad', label: { gu: 'કાલાવડ', hi: 'कालावड', en: 'Kalavad' } },
      { id: 'dhrol', label: { gu: 'ધ્રોલ', hi: 'ध्रोल', en: 'Dhrol' } },
    ],
  },
  {
    id: 'rajkot',
    label: { gu: 'રાજકોટ', hi: 'राजकोट', en: 'Rajkot' },
    talukas: [
      { id: 'all', label: { gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas' } },
      { id: 'rajkot_t', label: { gu: 'રાજકોટ', hi: 'राजकोट', en: 'Rajkot' } },
      { id: 'gondal', label: { gu: 'ગોંડલ', hi: 'गोंडल', en: 'Gondal' } },
      { id: 'jetpur', label: { gu: 'જેતપુર', hi: 'जेतपुर', en: 'Jetpur' } },
      { id: 'dhoraji', label: { gu: 'ધોરાજી', hi: 'धोराजी', en: 'Dhoraji' } },
    ],
  },
  {
    id: 'ahmedabad',
    label: { gu: 'અમદાવાદ', hi: 'अहमदाबाद', en: 'Ahmedabad' },
    talukas: [
      { id: 'all', label: { gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas' } },
      { id: 'ahmedabad_city', label: { gu: 'અમદાવાદ શહેર', hi: 'अहमदाबाद शहर', en: 'Ahmedabad City' } },
      { id: 'daskroi', label: { gu: 'દસ્ક્રોઈ', hi: 'दसक्रोई', en: 'Daskroi' } },
      { id: 'sanand', label: { gu: 'સાણંદ', hi: 'साणंद', en: 'Sanand' } },
      { id: 'dholka', label: { gu: 'ધોળકા', hi: 'धोलका', en: 'Dholka' } },
    ],
  },
  {
    id: 'surat',
    label: { gu: 'સુરત', hi: 'सूरत', en: 'Surat' },
    talukas: [
      { id: 'all', label: { gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas' } },
      { id: 'surat_city', label: { gu: 'સુરત શહેર', hi: 'सूरत शहर', en: 'Surat City' } },
      { id: 'choryasi', label: { gu: 'ચોર્યાસી', hi: 'चोरयासी', en: 'Choryasi' } },
      { id: 'olpad', label: { gu: 'ઓલપાડ', hi: 'ओलपाड', en: 'Olpad' } },
      { id: 'bardoli', label: { gu: 'બારડોલી', hi: 'बारडोली', en: 'Bardoli' } },
    ],
  },
  {
    id: 'kutch',
    label: { gu: 'કચ્છ', hi: 'कच्छ', en: 'Kutch' },
    talukas: [
      { id: 'all', label: { gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas' } },
      { id: 'bhuj', label: { gu: 'ભુજ', hi: 'भुज', en: 'Bhuj' } },
      { id: 'gandhidham', label: { gu: 'ગાંધીધામ', hi: 'गांधीधाम', en: 'Gandhidham' } },
      { id: 'anjar', label: { gu: 'અંજાર', hi: 'अंजार', en: 'Anjar' } },
      { id: 'mandvi', label: { gu: 'માંડવી', hi: 'मांडवी', en: 'Mandvi' } },
    ],
  },
  {
    id: 'vadodara',
    label: { gu: 'વડોદરા', hi: 'वडोदरा', en: 'Vadodara' },
    talukas: [
      { id: 'all', label: { gu: 'બધા તાલુકા', hi: 'सभी तालुका', en: 'All Talukas' } },
      { id: 'vadodara_t', label: { gu: 'વડોદરા', hi: 'वडोदरा', en: 'Vadodara' } },
      { id: 'savli', label: { gu: 'સાવલી', hi: 'सावली', en: 'Savli' } },
      { id: 'padra', label: { gu: 'પાદરા', hi: 'पादरा', en: 'Padra' } },
      { id: 'karjan', label: { gu: 'કરજણ', hi: 'करजण', en: 'Karjan' } },
    ],
  },
];
