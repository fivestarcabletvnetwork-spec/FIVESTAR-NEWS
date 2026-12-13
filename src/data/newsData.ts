import {
  LiveChannel,
  NewsArticle,
  NotificationItem,
  SponsoredAd,
  VideoReport,
} from '../types/news';

export const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBdkGRD2NtgNhlr8fvcpkJuGMF3d-NarFGSuZ3awaYzoyXP188t7ulxyDaA62uR8Scdfo962IuhYFBKPFloQDONEUIbhQOb9JF_FRNCHpoJIEq7WnPwljRr-Oc5pwlpcy8uEzG1ZkXihjKCOxtWdy4OqM6D1ULinwG0YRhuVNZJcom_enqcRPnvdOyv_NbKvGvIZlFlX1Lz6EJd_EZzRi8ZtdxYrbSO2UG-KxiIfy4AICHcfHDHYPUWthM';

const IMG_PORBANDAR_RAIN =
  'https://lh3.googleusercontent.com/aida/ALJJyrDcsARZVkHP_0X7Aae5962opcVkqHiB2swrEURr4JmTAHl0uLBOdr4IuCvW2m1e2_gveB0pAdQif58kSiIW8gXjxhVV1AfBNboKgBkTZuOg5FvLC0C_yENT1izXNryMjyPUE-69kATGPgEOwaUcLCgUjpyW7xAGEnUAokkVm-Uobvm_qjLNx625AMHB78tha3bypjdQpB-O0i4QUaNRDn5ZPB3i8KWqbtMVOt1NRADdEZSd-XESIEVaVJr5QQ';
const IMG_RAJKOT_BUSPORT =
  'https://lh3.googleusercontent.com/aida/ALJJyrDABB4ZuN6eoFMtULrN7wu3ufVyuU18UeNDEMGn2lXU0QCZnI7AN4Z3qtn-qbnkt3JXvZ_fKMQ0jro7TZNLFWw0eGoHHdc8Z0hdc2JNVwh-NQebn3kSLkj8ybhEeMXAGdCtECywv-uBEuI1pWje1G7c8j2Y-0FGgTh4nH2uK9KPaeDlH8pU5Inkxem9tBrb6mT8VCge9bCTZGwLXX2OiMnpVa-khtj9zJ7aAhmjeUJoxvum8NaDR10uF0VmoQ';
const IMG_JAMNAGAR_FARMERS =
  'https://lh3.googleusercontent.com/aida/ALJJyrD1WaInXQxuFyADm3_-Q506eCmTMCqWoEE4eZIeRNSn26juPWkxbYkSQwQz29dA7G_XdwZIMl9z-DJYovgG58TeusVu5Otbk3E5UiD12IfamIvcBcN6hNxO8lR0OmeReag4rUd6y8sduI7B9h8x_vTk_a506ixbG1PpG35q74nTEDTCyHGSBugRa7j1PhlAGDyTUbUJ8ZHCjZU9dqcQQkye8aRJ4TMzc4JE-rIlIQr7Whx5b2qU3gUaPWTe5lXyCg';
const IMG_PATEL_JEWELLERS =
  'https://lh3.googleusercontent.com/aida/ALJJyrBLcA1akrVksjC7YW00z9G8EpCurLMq5aOxgzoSa3gmobpyCnDI-Q5o7sDcUVYTIHjw7h3LgnhqBqwm4_gcQac4mkSWq-vUGZOEwBJpBXbtfwcjby95OU2IZsHjtFJcDsGWZF-HoLNYDwMPzbAJVWzFRjs6UorztvrAuVCWkSUKWNoWmaZyf3UlOr3oITIoYZY5PsSRqD948Ej4XF2H_jJAweySHVJLLWfFU0MIS2CZbqoue_r6v-RPJLqXMA';

const IMG_DWARKA_COAST = '/src/assets/images/news_dwarka_coast_1797177874993.jpg';
const IMG_AHMEDABAD_CIVIC = '/src/assets/images/news_ahmedabad_civic_1797177875164.jpg';
const IMG_SURAT_INDUSTRY = '/src/assets/images/news_surat_industry_1797177875406.jpg';
const IMG_RAJKOT_CRICKET = '/src/assets/images/news_rajkot_cricket_1797177875739.jpg';

export const BREAKING_TICKERS = {
  gu: [
    'પોરબંદર-દ્વારકા પંથકમાં ભારે વરસાદની આગાહી, તંત્ર એલર્ટ મોડ પર',
    'રાજકોટ નવા બસ પોર્ટ પર મુસાફરો માટે ડિજિટલ ટિકિટિંગ સેવા શરૂ',
    'જામનગરના લાલપુરમાં ખેડૂત સહાય અને પાક વીમા કેમ્પને બહોળો પ્રતિસાદ',
    'અમદાવાદ મેટ્રો ફેઝ-૨ના નવા રૂટનું સફળ ટ્રાયલ રન પૂર્ણ',
  ],
  hi: [
    'पोरबंदर-द्वारका क्षेत्र में भारी बारिश का अलर्ट, प्रशासन सतर्क',
    'राजकोट नए बस पोर्ट पर यात्रियों के लिए डिजिटल टिकटिंग सेवा शुरू',
    'जामनगर के लालपुर में किसान सहायता और फसल बीमा शिविर को भारी समर्थन',
    'अहमदाबाद मेट्रो फेज-2 के नए रूट का सफल ट्रायल रन पूरा',
  ],
  en: [
    'Heavy rain alert across Porbandar-Dwarka coast, administration on alert',
    'Digital ticketing and smart passenger amenities go live at Rajkot Bus Port',
    'Strong farmer turnout at Lalpur crop insurance & agri-support camp in Jamnagar',
    'Ahmedabad Metro Phase-2 new commuter corridor completes successful trial run',
  ],
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'porbandar-rain',
    districtId: 'porbandar',
    talukaId: 'kutiyana',
    category: 'gujarat',
    isFeatured: true,
    isBreaking: true,
    publishedMinutesAgo: 12,
    viewsCount: 8420,
    viewsLabel: { gu: '૮.૪K વ્યૂ', hi: '8.4K व्यूज', en: '8.4K views' },
    timeLabel: { gu: '૧૨ મિનિટ પહેલાં', hi: '12 मिनट पहले', en: '12m ago' },
    locationLabel: { gu: 'પોરબંદર • કુતિયાણા', hi: 'पोरबंदर • कुतियाणा', en: 'Porbandar • Kutiyana' },
    badgeLabel: { gu: 'બ્રેકિંગ ન્યૂઝ', hi: 'ब्रेकिंग न्यूज़', en: 'BREAKING NEWS' },
    title: {
      gu: 'પોરબંદર અને દેવભૂમિ દ્વારકામાં મેઘમહેર, ખેડૂતોમાં ખુશીની લહેર',
      hi: 'पोरबंदर और देवभूमि द्वारका में झमाझम बारिश, किसानों में खुशी की लहर',
      en: 'Monsoon showers bring relief across Porbandar and Devbhumi Dwarka',
    },
    summary: {
      gu: 'સૌરાષ્ટ્રના દરિયાકાંઠાના વિસ્તારોમાં સવારથી જ ધોધમાર વરસાદ શરૂ થતાં જળાશયોમાં નવા નીરની આવક થઈ છે.',
      hi: 'सौराष्ट्र के तटीय इलाकों में सुबह से तेज बारिश शुरू होने से जलाशयों में नए पानी की आवक हुई है।',
      en: 'Steady rainfall along the Saurashtra coast since morning has boosted water levels across local reservoirs.',
    },
    body: {
      gu: [
        'પોરબંદર, કુતિયાણા અને રાણાવાવ સહિત સમગ્ર પંથકમાં વહેલી સવારથી જ મેઘરાજાની ધમાકેદાર એન્ટ્રી થઈ છે. સતત વરસી રહેલા વરસાદના કારણે ભાદર અને ફોદાળા ડેમ સહિતના જળાશયોમાં નવા નીરની આવક નોંધાઈ છે.',
        'મગફળી અને કપાસનું વાવેતર કરી ચૂકેલા ખેડૂતો માટે આ વરસાદ કાચા સોના સમાન સાબિત થયો છે. કુતિયાણાના ઘેડ પંથકમાં પણ વાવણીલાયક વરસાદ પડતાં ગ્રામ્ય અર્થતંત્રમાં ઉત્સાહ જોવા મળ્યો છે.',
        'જિલ્લા વહીવટી તંત્ર દ્વારા નીચાણવાળા વિસ્તારોમાં તકેદારીના પગલાં લેવાયા છે અને માછીમારોને દરિયો ન ખેડવા સૂચના આપવામાં આવી છે. ડિઝાસ્ટર મેનેજમેન્ટ કંટ્રોલ રૂમ ૨૪ કલાક કાર્યરત રાખવામાં આવ્યો છે.',
      ],
      hi: [
        'पोरबंदर, कुतियाणा और राणावाव सहित पूरे क्षेत्र में सुबह से ही जोरदार बारिश शुरू हो गई है। लगातार हो रही वर्षा के कारण भादर और फोदाला बांध सहित स्थानीय जलाशयों में नए पानी की आवक दर्ज की गई है।',
        'मूंगफली और कपास की बुवाई कर चुके किसानों के लिए यह बारिश बेहद लाभदायक साबित हुई है। ग्रामीण क्षेत्रों में बुवाई के बाद अच्छी नमी मिलने से कृषि उम्मीदें बढ़ी हैं।',
        'जिला प्रशासन ने निचले इलाकों में सतर्कता बढ़ा दी है और मछुआरों को समुद्र में न जाने की सलाह दी गई है। आपदा प्रबंधन नियंत्रण कक्ष 24 घंटे सक्रिय है।',
      ],
      en: [
        'Heavy morning rainfall swept across Porbandar, Kutiyana, and Ranavav talukas, bringing fresh inflow into regional check dams and key reservoirs including Khambhala and Fodala.',
        'Agricultural experts say the timely downpour will significantly benefit groundnut and cotton crops across the Saurashtra coastal belt, lifting farmer sentiment ahead of the mid-season cycle.',
        'District authorities have placed emergency teams on standby in low-lying coastal pockets and issued advisories asking local fishing boats to stay moored until wind speeds subside.',
      ],
    },
    reporter: { gu: 'રાજેશ મહેતા', hi: 'राजेश मेहता', en: 'Rajesh Mehta' },
    readTime: { gu: '૩ મિનિટ વાંચન', hi: '3 मिनट पठन', en: '3 min read' },
    imageUrl: IMG_PORBANDAR_RAIN,
    imageAlt: {
      gu: 'પોરબંદરના દરિયાકાંઠાના ખેતરો અને ચોમાસાના વાદળો',
      hi: 'पोरबंदर के तटीय खेतों और मानसून के बादलों का दृश्य',
      en: 'Monsoon clouds and coastal farmland in Porbandar, Gujarat',
    },
  },
  {
    id: 'rajkot-busport',
    districtId: 'rajkot',
    talukaId: 'gondal',
    category: 'gujarat',
    publishedMinutesAgo: 25,
    viewsCount: 3400,
    viewsLabel: { gu: '૩.૪K વ્યૂ', hi: '3.4K व्यूज', en: '3.4K views' },
    timeLabel: { gu: '૨૫ મિનિટ પહેલાં', hi: '25 मिनट पहले', en: '25m ago' },
    locationLabel: { gu: 'રાજકોટ • ગોંડલ', hi: 'राजकोट • गोंडल', en: 'Rajkot • Gondal' },
    title: {
      gu: 'રાજકોટમાં નવા આધુનિક બસ પોર્ટનું લોકાર્પણ, મુસાફરો માટે ડિજિટલ સુવિધા',
      hi: 'राजकोट में नए आधुनिक बस पोर्ट का लोकार्पण, यात्रियों के लिए डिजिटल सुविधा',
      en: 'New modern bus port inaugurated in Rajkot with digital passenger amenities',
    },
    summary: {
      gu: 'સૌરાષ્ટ્રના મુસાફરો માટે એરપોર્ટ જેવી આધુનિક સુવિધાઓ, લાઇવ બસ ટ્રેકિંગ અને એસી વેઇટિંગ લાઉન્જ શરૂ કરાયા.',
      hi: 'सौराष्ट्र के यात्रियों के लिए एयरपोर्ट जैसी आधुनिक सुविधाएं, लाइव बस ट्रैकिंग और एसी वेटिंग लाउंज शुरू किए गए।',
      en: 'Airport-style waiting lounges, real-time bus tracking displays, and digital ticketing counters open for Saurashtra commuters.',
    },
    body: {
      gu: [
        'રાજકોટ શહેર અને ગોંડલ રૂટના હજારો દૈનિક મુસાફરો માટે આજનો દિવસ ઐતિહાસિક રહ્યો છે. નવનિર્મિત અત્યાધુનિક બસ પોર્ટનું વિધિવત લોકાર્પણ કરવામાં આવ્યું છે.',
        'આ ટર્મિનલમાં એલઇડી ડિજિટલ ટાઇમટેબલ, ઓનલાઇન ટિકિટ કિયોસ્ક, સ્વચ્છ વેઇટિંગ હોલ અને અલગ પાર્કિંગ વ્યવસ્થા ઊભી કરવામાં આવી છે.',
        'દરરોજ ૬૦૦થી વધુ એસટી બસોની અવરજવર સરળતાથી થઈ શકશે, જેનાથી શહેરના ટ્રાફિક ભારણમાં પણ ઘટાડો થશે.',
      ],
      hi: [
        'राजकोट शहर और गोंडल रूट के हजारों दैनिक यात्रियों के लिए आज नया आधुनिक बस पोर्ट समर्पित किया गया।',
        'टर्मिनल में एलईडी डिजिटल टाइमटेबल, ऑनलाइन टिकट कियोस्क, वातानुकूलित प्रतीक्षालय और व्यवस्थित पार्किंग की सुविधा उपलब्ध है।',
        'प्रतिदिन 600 से अधिक बसों का संचालन यहां से सुगमता से होगा, जिससे शहर के यातायात दबाव में भी कमी आएगी।',
      ],
      en: [
        'Thousands of daily commuters traveling between Rajkot, Gondal, and neighboring Saurashtra hubs now have access to a newly inaugurated modern bus port terminal.',
        'Equipped with LED departure boards, digital ticketing kiosks, accessible ramps, and climate-controlled waiting halls, the facility handles over 600 state transport departures daily.',
        'Transport officials confirmed that dedicated feeder lanes will also cut peak-hour congestion near the city’s central junction.',
      ],
    },
    reporter: { gu: 'કેતન દવે', hi: 'केतन दवे', en: 'Ketan Dave' },
    readTime: { gu: '૨ મિનિટ વાંચન', hi: '2 मिनट पठन', en: '2 min read' },
    imageUrl: IMG_RAJKOT_BUSPORT,
    imageAlt: {
      gu: 'રાજકોટનું આધુનિક બસ પોર્ટ ટર્મિનલ',
      hi: 'राजकोट का आधुनिक बस पोर्ट टर्मिनल',
      en: 'Modern city transit terminal in Rajkot',
    },
  },
  {
    id: 'jamnagar-farmers',
    districtId: 'jamnagar',
    talukaId: 'lalpur',
    category: 'agri',
    publishedMinutesAgo: 42,
    viewsCount: 1900,
    viewsLabel: { gu: '૧.૯K વ્યૂ', hi: '1.9K व्यूज', en: '1.9K views' },
    timeLabel: { gu: '૪૨ મિનિટ પહેલાં', hi: '42 मिनट पहले', en: '42m ago' },
    locationLabel: { gu: 'જામનગર • લાલપુર', hi: 'जामनगर • लालपुर', en: 'Jamnagar • Lalpur' },
    title: {
      gu: 'લાલપુર તાલુકામાં ખેડૂત સહાય કેમ્પનું આયોજન, પાક વીમા અંગે માર્ગદર્શન',
      hi: 'लालपुर तालुका में किसान सहायता शिविर का आयोजन, फसल बीमा पर मार्गदर्शन',
      en: 'Farmer assistance camp held in Lalpur taluka covering crop insurance',
    },
    summary: {
      gu: 'કૃષિ નિષ્ણાતોએ ખાતર વ્યવસ્થાપન, ડ્રિપ ઇરિગેશન અને પાક સુરક્ષા અંગે સ્થાનિક ખેડૂતોને સીધું માર્ગદર્શન આપ્યું.',
      hi: 'कृषि विशेषज्ञों ने उर्वरक प्रबंधन, ड्रिप सिंचाई और फसल सुरक्षा पर स्थानीय किसानों को मार्गदर्शन दिया।',
      en: 'Agronomy specialists guided growers on soil health, drip irrigation subsidies, and digital crop registration.',
    },
    body: {
      gu: [
        'જામનગર જિલ્લાના લાલપુર તાલુકા મથકે આજે વિશેષ ખેડૂત માર્ગદર્શન અને સહાય કેમ્પ યોજાયો હતો, જેમાં આસપાસના ૨૫ ગામોના ખેડૂતો મોટી સંખ્યામાં જોડાયા હતા.',
        'કેમ્પમાં કૃષિ અધિકારીઓએ ચોમાસુ પાકના રક્ષણ, જૈવિક ખાતરના ઉપયોગ અને ઓનલાઇન સહાય અરજી પ્રક્રિયાની સરળ સમજ આપી હતી.',
        'જિલ્લા પંચાયત દ્વારા આગામી સપ્તાહે કાલાવડ અને ધ્રોલ તાલુકામાં પણ આવા જ કેમ્પ યોજવાની જાહેરાત કરાઈ છે.',
      ],
      hi: [
        'जामनगर जिले के लालपुर तालुका केंद्र में आयोजित विशेष किसान सहायता शिविर में आसपास के 25 गांवों के किसानों ने भाग लिया।',
        'कृषि अधिकारियों ने मानसूनी फसलों की सुरक्षा, जैविक खाद के उपयोग और ऑनलाइन सहायता आवेदन प्रक्रिया की विस्तृत जानकारी दी।',
        'आगामी सप्ताह में कालावड़ और ध्रोल तालुका में भी ऐसे ही शिविर आयोजित किए जाएंगे।',
      ],
      en: [
        'Over 400 growers from 25 villages attended a dedicated farmer assistance camp in Lalpur taluka today, receiving hands-on help with crop insurance documentation and input subsidies.',
        'Soil scientists demonstrated moisture-conservation techniques and bio-fertilizer ratios tailored for Saurashtra’s black cotton soil.',
        'District agriculture officials confirmed that similar outreach camps will open in Kalavad and Dhrol next week.',
      ],
    },
    reporter: { gu: 'મીનાક્ષી જાડેજા', hi: 'मीनाक्षी जाडेजा', en: 'Meenakshi Jadeja' },
    readTime: { gu: '૩ મિનિટ વાંચન', hi: '3 मिनट पठन', en: '3 min read' },
    imageUrl: IMG_JAMNAGAR_FARMERS,
    imageAlt: {
      gu: 'જામનગરમાં લીલાછમ પાકનું નિરીક્ષણ કરતા ખેડૂતો',
      hi: 'जामनगर में हरी फसलों का निरीक्षण करते किसान',
      en: 'Farmers inspecting green crops in Jamnagar',
    },
  },
  {
    id: 'dwarka-coast',
    districtId: 'dwarka',
    talukaId: 'okhamandal',
    category: 'gujarat',
    isBreaking: true,
    publishedMinutesAgo: 58,
    viewsCount: 2750,
    viewsLabel: { gu: '૨.૭K વ્યૂ', hi: '2.7K व्यूज', en: '2.7K views' },
    timeLabel: { gu: '૫૮ મિનિટ પહેલાં', hi: '58 मिनट पहले', en: '58m ago' },
    locationLabel: { gu: 'દેવભૂમિ દ્વારકા • ઓખામંડળ', hi: 'देवभूमि द्वारका • ओखामंडल', en: 'Devbhumi Dwarka • Okhamandal' },
    title: {
      gu: 'ઓખા બંદરે માછીમારી બોટો પરત બોલાવાઈ, કોસ્ટ ગાર્ડનું પેટ્રોલિંગ વધારાયું',
      hi: 'ओखा बंदरगाह पर मछली पकड़ने वाली नावें वापस बुलाई गईं, कोस्ट गार्ड की गश्त बढ़ी',
      en: 'Fishing trawlers recalled to Okha harbour as coastal patrol intensifies',
    },
    summary: {
      gu: 'દરિયામાં તેજ પવન અને ઊંચા મોજાની શક્યતાને પગલે ઓખા અને દ્વારકા બંદરે ૧ નંબરનું ભયસૂચક સિગ્નલ લગાવાયું.',
      hi: 'समुद्र में तेज हवाओं और ऊंची लहरों की आशंका के चलते ओखा और द्वारका बंदरगाह पर चेतावनी सिग्नल लगाया गया।',
      en: 'Port authorities hoisted cautionary warning signals along Okhamandal coast ahead of gusty Arabian Sea winds.',
    },
    body: {
      gu: [
        'હવામાન વિભાગની ચેતવણી બાદ દેવભૂમિ દ્વારકા જિલ્લાના ઓખા બંદર પર દરિયાઈ સુરક્ષા એજન્સીઓ સતર્ક બની છે. તમામ માછીમાર બોટોને સુરક્ષિત રીતે કિનારે લાંગરી દેવામાં આવી છે.',
        'બંદર અધિકારીઓએ જણાવ્યું કે દરિયામાં ૪૫ થી ૫૫ કિમી પ્રતિ કલાકની ઝડપે પવન ફૂંકાવાની શક્યતા હોવાથી માછીમારોએ આગામી સૂચના સુધી દરિયામાં જવાનું ટાળવું.',
      ],
      hi: [
        'मौसम विभाग की चेतावनी के बाद देवभूमि द्वारका जिले के ओखा बंदरगाह पर समुद्री सुरक्षा एजेंसियां सतर्क हो गई हैं। सभी नौकाओं को सुरक्षित किनारे पर लंगर डाल दिया गया है।',
        'बंदरगाह अधिकारियों के अनुसार समुद्र में 45 से 55 किमी प्रति घंटे की रफ्तार से हवा चलने की संभावना है।',
      ],
      en: [
        'Maritime safety units at Okha port recalled dozens of coastal fishing trawlers to safe harbour berths following high-wind advisories along the Saurashtra shoreline.',
        'Harbour control teams noted wind gusts could touch 55 km/h over the next 24 hours, with Coast Guard vessels maintaining continuous radio contact with local boat associations.',
      ],
    },
    reporter: { gu: 'હરેશ ગોહિલ', hi: 'हरेश गोहिल', en: 'Haresh Gohil' },
    readTime: { gu: '૨ મિનિટ વાંચન', hi: '2 मिनट पठन', en: '2 min read' },
    imageUrl: IMG_DWARKA_COAST,
    imageAlt: {
      gu: 'ઓખા બંદરે લાંગરેલી માછીમારી બોટો અને વાદળછાયું આકાશ',
      hi: 'ओखा बंदरगाह पर खड़ी मछली पकड़ने की नावें',
      en: 'Wooden fishing trawlers moored at Okha harbour near Dwarka',
    },
  },
  {
    id: 'ahmedabad-metro',
    districtId: 'ahmedabad',
    talukaId: 'ahmedabad_city',
    category: 'politics',
    publishedMinutesAgo: 76,
    viewsCount: 4120,
    viewsLabel: { gu: '૪.૧K વ્યૂ', hi: '4.1K व्यूज', en: '4.1K views' },
    timeLabel: { gu: '૧ કલાક પહેલાં', hi: '1 घंटे पहले', en: '1h ago' },
    locationLabel: { gu: 'અમદાવાદ • અમદાવાદ શહેર', hi: 'अहमदाबाद • अहमदाबाद शहर', en: 'Ahmedabad • City' },
    title: {
      gu: 'રાજ્ય કેબિનેટની બેઠકમાં શહેરી પરિવહન અને મેટ્રો વિસ્તરણ માટે ₹૧,૨૦૦ કરોડની મંજૂરી',
      hi: 'राज्य कैबिनेट बैठक में शहरी परिवहन और मेट्रो विस्तार के लिए ₹1,200 करोड़ की मंजूरी',
      en: 'State cabinet clears ₹1,200 crore package for urban transit & metro links',
    },
    summary: {
      gu: 'અમદાવાદ, સુરત અને વડોદરામાં ઈલેક્ટ્રિક બસ ફ્લીટ અને લાસ્ટ-માઇલ કનેક્ટિવિટી પ્રોજેક્ટને વેગ મળશે.',
      hi: 'अहमदाबाद, सूरत और वडोदरा में इलेक्ट्रिक बस बेड़े और लास्ट-माइल कनेक्टिविटी परियोजनाओं को गति मिलेगी।',
      en: 'New funding targets electric feeder fleets and multi-modal station integration across Ahmedabad, Surat, and Vadodara.',
    },
    body: {
      gu: [
        'ગાંધીનગરમાં યોજાયેલી રાજ્ય મંત્રીમંડળની બેઠકમાં શહેરી વિકાસ અને જાહેર પરિવહનને મજબૂત બનાવવા મહત્વપૂર્ણ નિર્ણયો લેવાયા છે.',
        'અમદાવાદ મેટ્રો કોરિડોર સાથે જોડાયેલા મુખ્ય જંકશનો પર ઈલેક્ટ્રિક મિની બસો અને સ્માર્ટ પાર્કિંગ હબ વિકસાવવા ₹૧,૨૦૦ કરોડની ફાળવણી કરવામાં આવી છે.',
      ],
      hi: [
        'गांधीनगर में हुई राज्य मंत्रिमंडल की बैठक में शहरी विकास और सार्वजनिक परिवहन को मजबूत बनाने के लिए अहम फैसले लिए गए।',
        'अहमदाबाद मेट्रो कॉरिडोर से जुड़े प्रमुख जंक्शनों पर इलेक्ट्रिक फीडर बसें और स्मार्ट पार्किंग हब विकसित करने के लिए ₹1,200 करोड़ आवंटित किए गए हैं।',
      ],
      en: [
        'At the weekly cabinet meeting, state policymakers approved a ₹1,200 crore infrastructure allocation aimed at strengthening last-mile transit around metro stations and civic corridors.',
        'Urban transport planners will deploy 350 new electric feeder buses and unified smart-card ticketing linking municipal transit with suburban rail hubs.',
      ],
    },
    reporter: { gu: 'નિધિ પટેલ', hi: 'निधि पटेल', en: 'Nidhi Patel' },
    readTime: { gu: '૩ મિનિટ વાંચન', hi: '3 मिनट पठन', en: '3 min read' },
    imageUrl: IMG_AHMEDABAD_CIVIC,
    imageAlt: {
      gu: 'અમદાવાદ મેટ્રો કોરિડોર અને શહેરી માર્ગ',
      hi: 'अहमदाबाद मेट्रो कॉरिडोर और शहरी मार्ग',
      en: 'Ahmedabad metro rail overpass and civic avenue',
    },
  },
  {
    id: 'surat-textile',
    districtId: 'surat',
    talukaId: 'surat_city',
    category: 'business',
    publishedMinutesAgo: 95,
    viewsCount: 2890,
    viewsLabel: { gu: '૨.૯K વ્યૂ', hi: '2.9K व्यूज', en: '2.9K views' },
    timeLabel: { gu: '૧ કલાક પહેલાં', hi: '1 घंटे पहले', en: '1h ago' },
    locationLabel: { gu: 'સુરત • સુરત શહેર', hi: 'सूरत • सूरत शहर', en: 'Surat • City' },
    title: {
      gu: 'સુરતના ટેક્સટાઇલ ઉદ્યોગમાં નિકાસ ઓર્ડરમાં ૧૮%નો ઉછાળો, કારીગરોમાં ઉત્સાહ',
      hi: 'सूरत के टेक्सटाइल उद्योग में निर्यात ऑर्डर 18% बढ़े, कारीगरों में उत्साह',
      en: 'Surat textile cluster logs 18% rise in seasonal export orders',
    },
    summary: {
      gu: 'આગામી તહેવારોની સિઝન પહેલાં સ્થાનિક અને આંતરરાષ્ટ્રીય બજારોમાંથી સિન્થેટિક તથા ડિઝાઇનર ફેબ્રિકની માંગ વધી.',
      hi: 'आगामी त्योहारी सीजन से पहले घरेलू और अंतरराष्ट्रीय बाजारों से सिंथेटिक व डिजाइनर फैब्रिक की मांग बढ़ी।',
      en: 'Strong demand from domestic retail hubs and overseas buyers lifts weaving capacity across Pandesara and Sachin mills.',
    },
    body: {
      gu: [
        'ડાયમંડ અને ટેક્સટાઇલ નગરી સુરતમાં આગામી તહેવારો અને લગ્નસરાની સિઝનને ધ્યાનમાં રાખીને કાપડ બજારમાં તેજીનો માહોલ જોવા મળી રહ્યો છે.',
        'ટેક્સટાઇલ એસોસિએશનના આંકડા મુજબ પાછલા ત્રિમાસિક ગાળાની સરખામણીમાં નિકાસ ઓર્ડરમાં ૧૮ ટકાનો વધારો થયો છે, જેનાથી પાવરલૂમ એકમો પૂર્ણ ક્ષમતાથી ચાલી રહ્યા છે.',
      ],
      hi: [
        'डायमंड और टेक्सटाइल नगरी सूरत में आगामी त्योहारी और शादी के सीजन से पहले कपड़ा बाजार में तेजी का माहौल है।',
        'टेक्सटाइल एसोसिएशन के आंकड़ों के अनुसार पिछली तिमाही की तुलना में निर्यात ऑर्डर में 18 प्रतिशत की वृद्धि हुई है।',
      ],
      en: [
        'Weaving mills and textile trading houses in Surat reported an 18% surge in advance orders this quarter, driven by festive retail stocking and steady overseas shipments.',
        'Industry representatives credited automated jacquard upgrades and lower power tariffs for helping medium-scale units stay competitive globally.',
      ],
    },
    reporter: { gu: 'ભાર્ગવ શાહ', hi: 'भार्गव शाह', en: 'Bhargav Shah' },
    readTime: { gu: '૨ મિનિટ વાંચન', hi: '2 मिनट पठन', en: '2 min read' },
    imageUrl: IMG_SURAT_INDUSTRY,
    imageAlt: {
      gu: 'સુરતની ટેક્સટાઇલ મિલમાં કાપડ વણાટનું કામ',
      hi: 'सूरत की टेक्सटाइल मिल में बुनाई कार्य',
      en: 'Modern textile weaving facility in Surat, Gujarat',
    },
  },
  {
    id: 'rajkot-cricket',
    districtId: 'rajkot',
    talukaId: 'rajkot_t',
    category: 'sports',
    publishedMinutesAgo: 120,
    viewsCount: 5100,
    viewsLabel: { gu: '૫.૧K વ્યૂ', hi: '5.1K व्यूज', en: '5.1K views' },
    timeLabel: { gu: '૨ કલાક પહેલાં', hi: '2 घंटे पहले', en: '2h ago' },
    locationLabel: { gu: 'રાજકોટ • રાજકોટ', hi: 'राजकोट • राजकोट', en: 'Rajkot • City' },
    title: {
      gu: 'સૌરાષ્ટ્ર ટ્રોફી અંડર-૨૩ ક્રિકેટ ટુર્નામેન્ટમાં રાજકોટનો રોમાંચક વિજય',
      hi: 'सौराष्ट्र ट्रॉफी अंडर-23 क्रिकेट टूर्नामेंट में राजकोट की रोमांचक जीत',
      en: 'Rajkot clinches thrilling victory in Saurashtra Under-23 Cricket Trophy',
    },
    summary: {
      gu: 'ખંઢેરી સ્ટેડિયમ ખાતે રમાયેલી ફ્લડલાઇટ મેચમાં સ્થાનિક બોલરોની શાનદાર બોલિંગથી જામનગર સામે ૪ વિકેટે જીત.',
      hi: 'खंडेरी स्टेडियम में फ्लडलाइट के नीचे खेले गए मुकाबले में शानदार गेंदबाजी से जामनगर पर 4 विकेट से जीत।',
      en: 'Disciplined pace bowling under floodlights helped Rajkot chase down 218 with four wickets in hand.',
    },
    body: {
      gu: [
        'રાજકોટના સ્ટેડિયમ ખાતે રમાયેલી સૌરાષ્ટ્ર ઝોન અંડર-૨૩ વન-ડે મેચમાં રાજકોટની ટીમે છેલ્લી ઓવરમાં રોમાંચક વિજય મેળવ્યો છે.',
        'ઝડપી બોલરોએ ૩૮ રનમાં ૪ વિકેટ ઝડપી મેચનું પાસું પલટ્યું હતું, ત્યારબાદ મિડલ ઓર્ડર બેટ્સમેનોએ શાંતિથી લક્ષ્ય પૂરું કર્યું.',
      ],
      hi: [
        'राजकोट स्टेडियम में खेले गए सौराष्ट्र ज़ोन अंडर-23 एकदिवसीय मुकाबले में राजकोट की टीम ने अंतिम ओवर में रोमांचक जीत दर्ज की।',
        'तेज गेंदबाजों के शानदार प्रदर्शन के बाद मध्यक्रम के बल्लेबाजों ने सधी हुई पारी खेलकर लक्ष्य हासिल किया।',
      ],
      en: [
        'In a gripping floodlit clash at the Saurashtra Cricket Association ground, Rajkot defeated Jamnagar by four wickets with five balls to spare.',
        'Young pace spearheads claimed four early breakthroughs before a calm 74-run partnership anchored the chase in front of a lively home crowd.',
      ],
    },
    reporter: { gu: 'વિવેક જોશી', hi: 'विवेक जोशी', en: 'Vivek Joshi' },
    readTime: { gu: '૨ મિનિટ વાંચન', hi: '2 मिनट पठन', en: '2 min read' },
    imageUrl: IMG_RAJKOT_CRICKET,
    imageAlt: {
      gu: 'રાજકોટ ક્રિકેટ સ્ટેડિયમમાં ફ્લડલાઇટ હેઠળ ક્રિકેટ મેચ',
      hi: 'राजकोट क्रिकेट स्टेडियम में फ्लडलाइट मैच',
      en: 'Cricket match under floodlights in Rajkot, Gujarat',
    },
  },
];

export const SPONSORED_AD: SponsoredAd = {
  id: 'patel-jewellers-porbandar',
  districtId: 'porbandar',
  sponsorTag: {
    gu: 'જાહેરાત • SPONSORED',
    hi: 'विज्ञापन • SPONSORED',
    en: 'Advertisement • SPONSORED',
  },
  title: {
    gu: 'પટેલ જ્વેલર્સ — પોરબંદર',
    hi: 'पटेल ज्वेलर्स — पोरबंदर',
    en: 'Patel Jewellers — Porbandar',
  },
  description: {
    gu: 'શુદ્ધ ૨૨ કેરેટ સોનાના દાગીના પર મેકિંગ ચાર્જમાં ખાસ છૂટ.',
    hi: 'शुद्ध 22 कैरेट सोने के आभूषणों पर मेकिंग चार्ज में विशेष छूट।',
    en: 'Special making-charge discount on hallmarked 22K gold jewellery.',
  },
  ctaLabel: {
    gu: 'WhatsApp સંપર્ક',
    hi: 'WhatsApp संपर्क',
    en: 'WhatsApp Us',
  },
  whatsappUrl: 'https://wa.me/919800000000',
  imageUrl: IMG_PATEL_JEWELLERS,
  imageAlt: 'Patel Jewellers Porbandar gold jewelry showcase',
};

export const VIDEO_REPORTS: VideoReport[] = [
  {
    id: 'vid-porbandar-ground',
    districtId: 'porbandar',
    category: 'gujarat',
    duration: '04:18',
    viewsLabel: { gu: '૧૪.૨K વ્યૂ', hi: '14.2K व्यूज', en: '14.2K views' },
    timeLabel: { gu: '૨૦ મિનિટ પહેલાં', hi: '20 मिनट पहले', en: '20m ago' },
    locationLabel: { gu: 'પોરબંદર • કુતિયાણા', hi: 'पोरबंदर • कुतियाणा', en: 'Porbandar • Kutiyana' },
    title: {
      gu: 'ગ્રાઉન્ડ રિપોર્ટ: પોરબંદર અને ઘેડ પંથકમાં વરસાદી માહોલની સીધી તસવીરો',
      hi: 'ग्राउंड रिपोर्ट: पोरबंदर और घेड़ क्षेत्र में बारिश के ताज़ा हालात',
      en: 'Ground Report: Live visuals of heavy monsoon flow across Porbandar',
    },
    description: {
      gu: 'દરિયાકાંઠાથી લઈને ખેતરો સુધી વરસાદની સ્થિતિ અને વહીવટી તૈયારીઓનું વિગતવાર કવરેજ.',
      hi: 'तटीय इलाकों से लेकर खेतों तक बारिश की स्थिति और प्रशासनिक तैयारियों का विस्तृत कवरेज।',
      en: 'On-the-ground coverage from coastal jetties, check dams, and farmland across Kutiyana and Ranavav.',
    },
    reporter: { gu: 'રાજેશ મહેતા', hi: 'राजेश मेहता', en: 'Rajesh Mehta' },
    thumbnailUrl: IMG_PORBANDAR_RAIN,
    chapters: [
      { time: '00:00', label: { gu: 'પોરબંદર શહેરની સ્થિતિ', hi: 'पोरबंदर शहर के हालात', en: 'Porbandar city rainfall update' } },
      { time: '01:35', label: { gu: 'જળાશયોમાં પાણીની આવક', hi: 'जलाशयों में पानी की आवक', en: 'Reservoir inflow measurement' } },
      { time: '03:10', label: { gu: 'ખેડૂતો સાથે સીધો સંવાદ', hi: 'किसानों से सीधी बातचीत', en: 'Voices from local farmers' } },
    ],
  },
  {
    id: 'vid-okha-harbour',
    districtId: 'dwarka',
    category: 'gujarat',
    duration: '03:42',
    viewsLabel: { gu: '૯.૮K વ્યૂ', hi: '9.8K व्यूज', en: '9.8K views' },
    timeLabel: { gu: '૧ કલાક પહેલાં', hi: '1 घंटे पहले', en: '1h ago' },
    locationLabel: { gu: 'દેવભૂમિ દ્વારકા • ઓખામંડળ', hi: 'देवभूमि द्वारका • ओखामंडल', en: 'Devbhumi Dwarka • Okhamandal' },
    title: {
      gu: 'ઓખા જેટી પર ૨૦૦થી વધુ બોટો લંગારાઈ, બંદર પર સુરક્ષા એલર્ટ',
      hi: 'ओखा जेटी पर 200 से अधिक नावें लंगर डाली गईं, बंदरगाह पर सुरक्षा अलर्ट',
      en: 'Over 200 fishing vessels berthed safely at Okha Jetty amid sea alert',
    },
    description: {
      gu: 'માછીમાર આગેવાનો અને બંદર અધિકારીઓ સાથે ખાસ વાતચીત.',
      hi: 'मछुआरा नेताओं और बंदरगाह अधिकारियों से खास बातचीत।',
      en: 'Interviews with harbour masters and boat association leaders along Okhamandal coast.',
    },
    reporter: { gu: 'હરેશ ગોહિલ', hi: 'हरेश गोहिल', en: 'Haresh Gohil' },
    thumbnailUrl: IMG_DWARKA_COAST,
    chapters: [
      { time: '00:00', label: { gu: 'બંદર પર ચેતવણી સિગ્નલ', hi: 'बंदरगाह चेतावनी सिग्नल', en: 'Harbour warning signal hoisted' } },
      { time: '02:05', label: { gu: 'માછીમારોની પ્રતિક્રિયા', hi: 'मछुआरों की प्रतिक्रिया', en: 'Fishermen association briefing' } },
    ],
  },
  {
    id: 'vid-rajkot-busport',
    districtId: 'rajkot',
    category: 'gujarat',
    duration: '02:55',
    viewsLabel: { gu: '૬.૩K વ્યૂ', hi: '6.3K व्यूज', en: '6.3K views' },
    timeLabel: { gu: '૨ કલાક પહેલાં', hi: '2 घंटे पहले', en: '2h ago' },
    locationLabel: { gu: 'રાજકોટ • ગોંડલ', hi: 'राजकोट • गोंडल', en: 'Rajkot • Gondal' },
    title: {
      gu: 'રાજકોટ નવા બસ પોર્ટની અંદરની ખાસ ઝલક: કેવી છે ડિજિટલ સુવિધાઓ?',
      hi: 'राजकोट नए बस पोर्ट के भीतर की खास झलक: कैसी हैं डिजिटल सुविधाएं?',
      en: 'Inside Rajkot’s new transit hub: Tour of digital passenger lounges',
    },
    description: {
      gu: 'બુકિંગ કિયોસ્કથી લઈને એસી લાઉન્જ સુધીનો સંપૂર્ણ વીડિયો વોકથ્રુ.',
      hi: 'बुकिंग कियोस्क से लेकर एसी लाउंज तक का पूरा वीडियो वॉकथ्रू।',
      en: 'Walkthrough of automated departures, accessible bays, and commuter feedback.',
    },
    reporter: { gu: 'કેતન દવે', hi: 'केतन दवे', en: 'Ketan Dave' },
    thumbnailUrl: IMG_RAJKOT_BUSPORT,
    chapters: [
      { time: '00:00', label: { gu: 'ટર્મિનલ પ્રવેશ અને કિયોસ્ક', hi: 'टर्मिनल प्रवेश और कियोस्क', en: 'Main concourse & kiosks' } },
      { time: '01:28', label: { gu: 'મુસાફરોના પ્રતિભાવો', hi: 'यात्रियों की प्रतिक्रिया', en: 'Commuter reactions' } },
    ],
  },
  {
    id: 'vid-surat-textile',
    districtId: 'surat',
    category: 'business',
    duration: '05:06',
    viewsLabel: { gu: '૭.૧K વ્યૂ', hi: '7.1K व्यूज', en: '7.1K views' },
    timeLabel: { gu: '૩ કલાક પહેલાં', hi: '3 घंटे पहले', en: '3h ago' },
    locationLabel: { gu: 'સુરત • સુરત શહેર', hi: 'सूरत • सूरत शहर', en: 'Surat • City' },
    title: {
      gu: 'સુરત ટેક્સટાઇલ મિલોમાં નવી ટેકનોલોજીથી વધ્યું ઉત્પાદન, જુઓ વિશેષ અહેવાલ',
      hi: 'सूरत की टेक्सटाइल मिलों में नई तकनीक से बढ़ा उत्पादन, देखें विशेष रिपोर्ट',
      en: 'Special Report: How high-speed looms are driving Surat textile exports',
    },
    description: {
      gu: 'તહેવારોની માંગ વચ્ચે સુરતના કાપડ બજારનો ગ્રાઉન્ડ રિપોર્ટ.',
      hi: 'त्योहारी मांग के बीच सूरत के कपड़ा बाजार की ग्राउंड रिपोर्ट।',
      en: 'Factory floor visit showing automated weaving lines and seasonal dispatch trends.',
    },
    reporter: { gu: 'ભાર્ગવ શાહ', hi: 'भार्गव शाह', en: 'Bhargav Shah' },
    thumbnailUrl: IMG_SURAT_INDUSTRY,
    chapters: [
      { time: '00:00', label: { gu: 'ફેક્ટરી ફ્લોર મુલાકાત', hi: 'फैक्ट्री फ्लोर विजिट', en: 'Inside the weaving unit' } },
      { time: '02:45', label: { gu: 'નિકાસ આંકડાઓનું વિશ્લેષણ', hi: 'निर्यात आंकड़ों का विश्लेषण', en: 'Export demand breakdown' } },
    ],
  },
];

export const LIVE_CHANNELS: LiveChannel[] = [
  {
    id: 'fivestar-gujarat',
    name: {
      gu: 'ફાઇવસ્ટાર ન્યૂઝ ગુજરાતી (HD)',
      hi: 'फाइवस्टार न्यूज़ गुजराती (HD)',
      en: 'Fivestar News Gujarati (HD)',
    },
    programTitle: {
      gu: 'મેગા બુલેટિન: સૌરાષ્ટ્ર-કચ્છ ચોમાસુ લાઇવ કવરેજ',
      hi: 'मेगा बुलेटिन: सौराष्ट्र-कच्छ मानसून लाइव कवरेज',
      en: 'Mega Bulletin: Saurashtra & Kutch Monsoon Live Desk',
    },
    anchor: { gu: 'એન્કર: ધ્રુવી વ્યાસ', hi: 'एंकर: ध्रुवी व्यास', en: 'Anchor: Dhruvi Vyas' },
    viewers: '18,420',
    languageTag: 'GUJ',
    posterUrl: IMG_PORBANDAR_RAIN,
    schedule: [
      {
        time: '08:00 AM',
        title: { gu: 'સવારના તાજા સમાચાર અને હવામાન અપડેટ', hi: 'सुबह के ताज़ा समाचार और मौसम अपडेट', en: 'Morning Headlines & Weather Watch' },
        isCurrent: true,
      },
      {
        time: '09:30 AM',
        title: { gu: 'જિલ્લા રાઉન્ડઅપ: પોરબંદર થી સુરત', hi: 'जिला राउंडअप: पोरबंदर से सूरत', en: 'District Roundup: Porbandar to Surat' },
      },
      {
        time: '11:00 AM',
        title: { gu: 'ખેડૂત સંવાદ અને બજાર ભાવ', hi: 'किसान संवाद और मंडी भाव', en: 'Krishi Samvad & Mandi Rates' },
      },
    ],
  },
  {
    id: 'fivestar-saurashtra',
    name: {
      gu: 'ફાઇવસ્ટાર સૌરાષ્ટ્ર પ્રાદેશિક',
      hi: 'फाइवस्टार सौराष्ट्र क्षेत्रीय',
      en: 'Fivestar Saurashtra Regional',
    },
    programTitle: {
      gu: 'સૌરાષ્ટ્ર એક્સપ્રેસ: બંદરો, જળાશયો અને ગ્રામ્ય રિપોર્ટ',
      hi: 'सौराष्ट्र एक्सप्रेस: बंदरगाह, जलाशय और ग्रामीण रिपोर्ट',
      en: 'Saurashtra Express: Coastal Ports & Dam Levels',
    },
    anchor: { gu: 'એન્કર: મયૂર જાની', hi: 'एंकर: मयूर जानी', en: 'Anchor: Mayur Jani' },
    viewers: '9,140',
    languageTag: 'SAU',
    posterUrl: IMG_DWARKA_COAST,
    schedule: [
      {
        time: '08:00 AM',
        title: { gu: 'ઓખા, પોરબંદર અને વેરાવળ બંદર લાઇવ', hi: 'ओखा, पोरबंदर और वेरावल बंदरगाह लाइव', en: 'Okha, Porbandar & Veraval Port Live' },
        isCurrent: true,
      },
      {
        time: '10:00 AM',
        title: { gu: 'રાજકોટ-જામનગર શહેરી મુદ્દા', hi: 'राजकोट-जामनगर शहरी मुद्दे', en: 'Rajkot & Jamnagar Civic Desk' },
      },
    ],
  },
  {
    id: 'fivestar-debate',
    name: {
      gu: 'ફાઇવસ્ટાર વિશેષ ચર્ચા',
      hi: 'फाइवस्टार विशेष चर्चा',
      en: 'Fivestar Special Debate',
    },
    programTitle: {
      gu: 'ગુજરાત વિકાસ મંચ: શહેરી પરિવહન અને મેટ્રો ભવિષ્ય',
      hi: 'गुजरात विकास मंच: शहरी परिवहन और मेट्रो भविष्य',
      en: 'Gujarat Civic Forum: Urban Mobility & Metro Expansion',
    },
    anchor: { gu: 'એન્કર: પ્રતીક ત્રિવેદી', hi: 'एंकर: प्रतीक त्रिवेदी', en: 'Anchor: Pratik Trivedi' },
    viewers: '6,380',
    languageTag: 'LIVE',
    posterUrl: IMG_AHMEDABAD_CIVIC,
    schedule: [
      {
        time: '08:00 AM',
        title: { gu: 'અમદાવાદ-સુરત ઈન્ફ્રાસ્ટ્રક્ચર પેનલ ચર્ચા', hi: 'अहमदाबाद-सूरत इंफ्रास्ट्रक्चर पैनल चर्चा', en: 'Ahmedabad-Surat Infrastructure Panel' },
        isCurrent: true,
      },
      {
        time: '10:30 AM',
        title: { gu: 'વ્યાપાર અને નિકાસ વિશેષ', hi: 'व्यापार और निर्यात विशेष', en: 'Industry & Exports Special' },
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    articleId: 'porbandar-rain',
    isBreaking: true,
    timeLabel: { gu: '૧૨ મિનિટ પહેલાં', hi: '12 मिनट पहले', en: '12m ago' },
    locationLabel: { gu: 'પોરબંદર • કુતિયાણા', hi: 'पोरबंदर • कुतियाणा', en: 'Porbandar • Kutiyana' },
    title: {
      gu: 'પોરબંદર અને દ્વારકામાં ભારે વરસાદ: જળાશયોમાં નવા નીરની આવક',
      hi: 'पोरबंदर और द्वारका में भारी बारिश: जलाशयों में नए पानी की आवक',
      en: 'Heavy rain across Porbandar & Dwarka: Reservoir levels rise',
    },
  },
  {
    id: 'notif-2',
    articleId: 'dwarka-coast',
    isBreaking: true,
    timeLabel: { gu: '૫૮ મિનિટ પહેલાં', hi: '58 मिनट पहले', en: '58m ago' },
    locationLabel: { gu: 'દેવભૂમિ દ્વારકા • ઓખામંડળ', hi: 'देवभूमि द्वारका • ओखामंडल', en: 'Devbhumi Dwarka • Okhamandal' },
    title: {
      gu: 'ઓખા બંદરે માછીમારી બોટો પરત બોલાવાઈ, કોસ્ટ ગાર્ડ એલર્ટ',
      hi: 'ओखा बंदरगाह पर नावें वापस बुलाई गईं, कोस्ट गार्ड अलर्ट',
      en: 'Fishing trawlers recalled to Okha port amid gusty winds',
    },
  },
  {
    id: 'notif-3',
    articleId: 'rajkot-busport',
    timeLabel: { gu: '૨૫ મિનિટ પહેલાં', hi: '25 मिनट पहले', en: '25m ago' },
    locationLabel: { gu: 'રાજકોટ • ગોંડલ', hi: 'राजकोट • गोंडल', en: 'Rajkot • Gondal' },
    title: {
      gu: 'રાજકોટમાં આધુનિક બસ પોર્ટનું લોકાર્પણ, ડિજિટલ ટિકિટિંગ શરૂ',
      hi: 'राजकोट में आधुनिक बस पोर्ट का लोकार्पण, डिजिटल टिकटिंग शुरू',
      en: 'Rajkot modern bus port opens with live digital departures',
    },
  },
  {
    id: 'notif-4',
    articleId: 'jamnagar-farmers',
    timeLabel: { gu: '૪૨ મિનિટ પહેલાં', hi: '42 मिनट पहले', en: '42m ago' },
    locationLabel: { gu: 'જામનગર • લાલપુર', hi: 'जामनगर • लालपुर', en: 'Jamnagar • Lalpur' },
    title: {
      gu: 'લાલપુરમાં ખેડૂત સહાય કેમ્પ: પાક વીમા અંગે માર્ગદર્શન',
      hi: 'लालपुर में किसान सहायता शिविर: फसल बीमा पर मार्गदर्शन',
      en: 'Lalpur farmer camp covers crop insurance & drip subsidies',
    },
  },
];

export const WEATHER_BULLETINS = [
  {
    district: { gu: 'પોરબંદર', hi: 'पोरबंदर', en: 'Porbandar' },
    rainfall: '68 mm',
    status: { gu: 'મધ્યમ થી ભારે વરસાદ', hi: 'मध्यम से भारी बारिश', en: 'Moderate to Heavy Rain' },
  },
  {
    district: { gu: 'દેવભૂમિ દ્વારકા', hi: 'देवभूमि द्वारका', en: 'Dwarka' },
    rainfall: '54 mm',
    status: { gu: 'દરિયાકાંઠે તેજ પવન', hi: 'तटीय क्षेत्र में तेज हवा', en: 'Gusty Coastal Winds' },
  },
  {
    district: { gu: 'જામનગર', hi: 'जामनगर', en: 'Jamnagar' },
    rainfall: '31 mm',
    status: { gu: 'હળવો થી મધ્યમ વરસાદ', hi: 'हल्की से मध्यम बारिश', en: 'Light to Moderate Showers' },
  },
  {
    district: { gu: 'રાજકોટ', hi: 'राजकोट', en: 'Rajkot' },
    rainfall: '24 mm',
    status: { gu: 'વાદળછાયું વાતાવરણ', hi: 'बादल छाए रहने के आसार', en: 'Overcast & Breezy' },
  },
];
