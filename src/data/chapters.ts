export type QuestionType = 'case' | 'choice' | 'truefalse' | 'match' | 'map' | 'route';

export interface MatchPair {
  left: string;
  right: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  /** case / choice */
  options?: string[];
  correctIndex?: number;
  /** truefalse uchun maxsus yorliqlar (masalan: "Qonunga mos" / "Qonunga zid") */
  labels?: [string, string];
  /** match */
  pairs?: MatchPair[];
  /** map — maqsad viloyat id */
  region?: string;
  /** route — 3 ta hokimiyat tarmog'i */
  correctBranch?: number;
  explanation: string;
}

export const ROUTE_BRANCHES = [
  { icon: '📜', label: 'Qonun chiqaruvchi', sub: 'Oliy Majlis' },
  { icon: '🏛️', label: 'Ijro etuvchi', sub: 'Hukumat (VM)' },
  { icon: '⚖️', label: 'Sud hokimiyati', sub: 'Sudlar' },
];

export interface Chapter {
  id: number;
  title: string;
  place: string;
  icon: string;
  mission: string;
  intro: string[];
  outro: string[];
  questions: Question[];
}

export const chapters: Chapter[] = [
  /* ================= 1-BOB — DAVLAT QURUVCHI ================= */
  {
    id: 1,
    title: 'Davlat quruvchi',
    place: 'I-bob: Asosiy printsiplar',
    icon: '🏗️',
    mission: 'Vazifang: davlatning asos tuzilmasini to‘g‘ri qurish — poytaxt, til, ramzlar va qonun ustunligini aniqlash.',
    intro: [
      'Sen «Davlat quruvchi» laboratoriyasidasan: qo‘lingda yangi konstitutsiya loyihasi turibdi.',
      'Har bir qaror — davlatning poydevori. Xato qaror butun tuzilmani buzishi mumkin!',
      'Vaziyatlarni o‘qib, to‘g‘ri javobni tanla — davlatni mustahkam qur.',
    ],
    outro: [
      'Qurilish tugadi! Davlatning asosiy printsiplari mustahkamlandi: suverenlik, xalq hokimiyati, qonun ustunligi.',
      'Keyingi joy — «Huquq himoyachisi» bo‘limi: jinoyatlarni fosh qil!',
    ],
    questions: [
      {
        id: 'c1q1',
        type: 'case',
        text: 'ISH YURITUVCHI: «Yangi konstitutsiya loyihasi qachon qabul qilinganini aniqlang». Qaysi sana to‘g‘ri?',
        options: [
          '1992-yil 8-dekabr',
          '2023-yil 30-aprel (referendum)',
          '2023-yil 1-may',
          '1991-yil 1-sentabr',
        ],
        correctIndex: 1,
        explanation:
          'Yangi tahrirdagi Konstitutsiya 2023-yil 30-aprel referendumida qabul qilingan va 1-maydan kuchga kirgan. 8-dekabr — 1992-yilda birinchi Konstitutsiya qabul qilingan kun (Konstitutsiya kuni).',
      },
      {
        id: 'c1q2',
        type: 'case',
        text: 'Loyihaning 1-moddasini to‘ldiring: «O‘zbekiston — boshqaruvning respublika shakliga ega bo‘lgan … davlat».',
        options: [
          'faqat demokratik',
          'faqat ijtimoiy',
          'suveren, demokratik, huquqiy, ijtimoiy va dunyoviy',
          'monarxiya shaklidagi',
        ],
        correctIndex: 2,
        explanation:
          '1-modda: O‘zbekiston — boshqaruvning respublika shakliga ega bo‘lgan suveren, demokratik, huquqiy, ijtimoiy va dunyoviy davlat.',
      },
      {
        id: 'c1q3',
        type: 'truefalse',
        text: 'Loyihaning 6-moddasiga ko‘ra davlat poytaxti — Toshkent shahri.',
        options: ['To‘g‘ri', 'Buzoq'],
        correctIndex: 0,
        explanation: '6-modda: O‘zbekiston Respublikasining poytaxti — Toshkent shahri.',
      },
      {
        id: 'c1q4',
        type: 'case',
        text: 'Quruvchilar davlat tilini belgilash kerak. Konstitutsiya bo‘yicha davlat tili qaysi?',
        options: ['O‘zbek tili', 'Rus tili', 'Qoraqalpoq tili', 'Ingliz tili'],
        correctIndex: 0,
        explanation: '4-modda: O‘zbekiston Respublikasining davlat tili — o‘zbek tilidir.',
      },
      {
        id: 'c1q5',
        type: 'case',
        text: 'Davlat ramzlari — bayroq, gerb va madhiya. Bular qaysi moddada belgilangan?',
        options: ['3-modda', '5-modda', '9-modda', '15-modda'],
        correctIndex: 1,
        explanation:
          '5-modda: O‘zbekiston Respublikasining davlat ramzlari — bayrog‘i, gerbi va madhiyasidir. Davlat ramzlari davlat himoyasidadir.',
      },
      {
        id: 'c1q6',
        type: 'truefalse',
        text: 'Xalq — davlat hokimiyatining birdan- bir manbasi (7-modda).',
        options: ['To‘g‘ri', 'Buzoq'],
        correctIndex: 0,
        explanation:
          '7-modda: Xalq davlat hokimiyatining birdan- bir manbasi. Davlat hokimiyati xalq manfaatlarini ko‘zlab amalga oshiriladi.',
      },
      {
        id: 'c1q7',
        type: 'case',
        text: 'Qurilish nazorati: qonun Konstitutsiyaga zid chiqdi. Nima bo‘ladi?',
        options: [
          'Qonun Konstitutsiyadan yuqori turadi',
          'Konstitutsiya oliy yuridik kuchga ega — zid qonun qo‘llanmaydi (15-modda)',
          'Ikki hujjat teng turadi',
          'Masalani xalq hal qiladi',
        ],
        correctIndex: 1,
        explanation:
          '15-modda: Konstitutsiya oliy yuridik kuchga ega, to‘g‘ridan-to‘g‘ri amal qiladi. Hech qanday qonun unga zid bo‘la olmaydi.',
      },
    ],
  },

  /* ================= 2-BOB — HUQUQ HIMOYACHISI ================= */
  {
    id: 2,
    title: 'Huquq himoyachisi',
    place: 'II-bob: Inson va fuqaroning huquqlari',
    icon: '🕵️',
    mission: 'Vazifang: jinoyatlarni fosh qilish — qaysi huquq buzilganini aniqla va modda bilan ayblov e’lon qil!',
    intro: [
      'Sen «Huquq himoyachisi» byurosidasan. Masalangga bir nechta shikoyat tushdi: odamlarning huquqlari buzilmoqda.',
      'Har bir ishda: vaziyatni o‘qib, qaysi huquq buzilganini top va konstitutsiya moddasiga asoslanib ayblov e’lon qil.',
      'Jinoyatchini to‘g‘ri fosh qilsang — ish yopiladi. Xato ayblov — haqiqiy jinoyatchi ozod qoladi!',
    ],
    outro: [
      'Barcha ishlar yopildi! Sen huquqlarni himoya qilding: erkinlik, tenglik, maxfiylik va mehnat kafolatlari.',
      'Keyingi manba — «Oila maslahati»: jamiyat va shaxs masalalari.',
    ],
    questions: [
      {
        id: 'c2q1',
        type: 'case',
        text: 'ISH #1: Xayriddin ishga joylashish uchun hujjat topshirdi, lekin «o‘zbekcha bilmaydi» degan sabab bilan rad etildi. Qaysi huquq buzildi?',
        options: [
          'Mehnat huquqi emas, bu oddiy rad etish',
          'Qonun oldida tenglik — til, millatdan qat’i nazar (19-modda)',
          'Saylov huquqi',
          'Ta’lim huquqi',
        ],
        correctIndex: 1,
        explanation:
          '19-modda: barcha fuqarolar jinsi, millati, tili, dini va boshqa belgilaridan qat’i nazar qonun oldida tengdir. Bunday rad etish konstitutsiyaga ziddir.',
      },
      {
        id: 'c2q2',
        type: 'case',
        text: 'ISH #2: Sodiq sud qarorisiz 72 soat qamoqda saqlandi. Qaysi normala buzildi?',
        options: [
          'Hech qanday normala buzilmagan',
          'Sud qarorisiz 48 soatdan ortiq saqlash taqiqlanadi',
          'Faqat 24 soat qoidasi buzildi',
          'Bu faqat jinoiy jarima masalasi',
        ],
        correctIndex: 1,
        explanation:
          'Yangi Konstitutsiyaga ko‘ra, shaxs sud qarorisiz 48 soatdan ortiq muddatga saqlanishi mumkin emas. 72 soat — bu qonunbuzarlik.',
      },
      {
        id: 'c2q3',
        type: 'case',
        text: 'ISH #3: Zavodda ishchilarga haq to‘lmasdan majburiy ishlatildi. Qonun bunga nima deydi?',
        options: [
          'Ruxsat etiladi — bu tadbirkorlik erkinligi',
          'Majburiy mehnat taqiqlangan (2023 tahriri)',
          'Faqat bayram kunlarda ruxsat etiladi',
          'Nazorat qilinmaydi',
        ],
        correctIndex: 1,
        explanation:
          'Yangi tahrirdagi Konstitutsiyada majburiy mehnat taqiqlangan — bu muhim kafolatlardan biri.',
      },
      {
        id: 'c2q4',
        type: 'case',
        text: 'ISH #4: Kimdir sening shaxsiy xatlaringni va telefon suhbatlaringni o‘qimoqda. Konstitutsiya nima deydi?',
        options: [
          'Istalgan vaqta o‘qish mumkin',
          'Pochta, telefon maxfiyligi himoyalangan — faqat sud qarori bilan cheklanadi',
          'Faqat ota-ona o‘qishi mumkin',
          'Cheklash umuman mumkin emas',
        ],
        correctIndex: 1,
        explanation:
          'Konstitutsiya pochta xatlari, telefon suhbatlari va boshqa xabarlar maxfiyligini kafolatlaydi; ularni faqat sud qarori bilan cheklash mumkin (31-modda atrofida).',
      },
      {
        id: 'c2q5',
        type: 'case',
        text: 'ISH #5: Niko’lni fuqarolikdan chiqarish talab qilinmoqda. Konstitutsiya bunga yo‘l qo‘yadimi?',
        options: [
          'Ha, fuqarolik olinishi mumkin',
          'Yo‘q — fuqarolarni chet elga berish (ekstraditsiya) taqiqlangan',
          'Faqat sud orqali',
          'Prezident roziligi bilan',
        ],
        correctIndex: 1,
        explanation:
          'Yangi Konstitutsiyada O‘zbekiston fuqarolarini chet elga berish (ekstraditsiya) taqiqlangan — bu fuqaro himoyasining muhim kafolati.',
      },
      {
        id: 'c2q6',
        type: 'match',
        text: 'AYBLOVNI MODDA BILAN MOSLA: har bir holatni to‘g‘ri modda bilan juftlang.',
        pairs: [
          { left: 'Inson huquqlari tug‘ilganidan boshlab tegishli', right: '19-modda' },
          { left: 'Sud qarorisiz saqlash — 48 soat chegarasi', right: 'Yangi kafolat (2023)' },
          { left: 'O‘lim jazosi bekor qilingan', right: '2023-yil tahriri' },
          { left: 'Oliy ma’limot — tanlov asosida bepul', right: '51-modda' },
        ],
        explanation:
          'Moddalarni to‘g‘ri moslash — huquqiy savodxonlikning asosi. 19-modda tenglik va tug‘ilishdan huquq; 51-modda ta’lim huquqi; 2023 tahriri o‘lim jazosini bekor qildi va yangi kafolatlar kiritdi.',
      },
      {
        id: 'c2q7',
        type: 'truefalse',
        text: 'Fuqaro o‘lim jazosiga mahkum qilinishi mumkin (2023-yilgi Konstitutsiya).',
        options: ['To‘g‘ri', 'Buzoq'],
        correctIndex: 1,
        explanation: 'Yangi tahrirdagi Konstitutsiyada o‘lim jazosi bekor qilingan — bu buzoh (notog‘ri) da’vo.',
      },
      {
        id: 'c2q8',
        type: 'case',
        text: 'ISH #6: Maktabda «internetga kirish huquqi yo‘q» deyilyapti. Konstitutsiya bunga nima deydi?',
        options: [
          'To‘g‘ri, internet maxfiy',
          'Davlat internet va axborot texnologiyalaridan foydalanish imkonini kafolatlaydi (33-modda)',
          'Faqat kattalarga',
          'Bu Konstitutsiyada umuman yo‘q',
        ],
        correctIndex: 1,
        explanation:
          'Yangi tahrirda fuqarolarning internetga kirish huquqi alohida kafolatlangan — bu raqamli davlatning asosi.',
      },
    ],
  },

  /* ================= 3-BOB — OILA MASLAHATI ================= */
  {
    id: 3,
    title: 'Oila maslahati',
    place: 'III-bob: Jamiyat va shaxs',
    icon: '👪',
    mission: 'Vazifang: oilaviy va jamiyat masalalari bo‘yicha to‘g‘ri qaror qabul qilish.',
    intro: [
      'Sen «Oila maslahati» markazidasan: fuqarolar oila, ta’lim, birdamlik masalalari bilan murojaat qilishmoqda.',
      'Har bir vaziyatda Konstitutsiya qadriyatlaridan kelib chiqib, eng adolatli qarorni tan.',
      'Yaxshi maslahatchi — jamiyat mustahkamligini ta’minlaydi.',
    ],
    outro: [
      'Maslahatlar qabul qilindi! Oila, ta’lim va birdamlik — jamiyatning mustahkam poydevori.',
      'Keyingi joy — «Xarita o‘yini»: ma’muriy-hududiy tuzilishni o‘rgan.',
    ],
    questions: [
      {
        id: 'c3q1',
        type: 'case',
        text: 'Vaziyat: Alisher ota-onasiga yordam berishni xohlaydi, lekin «bu majburiyat emas» deydi. Konstitutsiya nima deydi?',
        options: [
          'Ha, majburiyat emas',
          'Voyaga yetgan, ish qobiliyatiga ega farzandlar ota-onaga g‘amxo‘rlik qilishi shart',
          'Faqat qizlar majbur',
          'Faqat turg‘un daromadli bolalar majbur',
        ],
        correctIndex: 1,
        explanation:
          'Konstitutsiyaga ko‘ra, voyaga yetgan va ish qobiliyatiga ega bolalar ota-onalariga g‘amxo‘rlik qilishlari shart.',
      },
      {
        id: 'c3q2',
        type: 'case',
        text: 'Vaziyat: Ota-ona farzandini maktabga yubormoqchi, lekin «majburiyat emas» deydi. Asosiy burch qaysi?',
        options: [
          'Faqat moliyaviy yordam',
          'Voyaga yetguncha boqish, tarbiyalash, sog‘lom va to‘laqonli kamol topishida g‘amxo‘rlik qilish (77-modda)',
          'Faqat ovqat berish',
          'Hech qanday majburiyat yo‘q',
        ],
        correctIndex: 1,
        explanation:
          '77-modda: Ota-onalar farzandlarini voyaga yetguncha boqish, tarbiyalash, sog‘lom, to‘laqonli va har tomonlama kamol topishi xususida g‘amxo‘rlik qilishga majburdir.',
      },
      {
        id: 'c3q3',
        type: 'case',
        text: 'Vaziyat: Sinfqa boshqa millatdan kelgan o‘quvchi keldi. U bilan munosabat qanday bo‘lishi kerak?',
        options: [
          'U alohida o‘tirishi kerak',
          'Millatidan qat’i nazar hurmat — barcha fuqarolar teng (19-modda)',
          'Faqat o‘z millatidagilar bilan do‘stlashsin',
          'Uning huquqlari boshqacha',
        ],
        correctIndex: 1,
        explanation:
          'Inson va fuqarolar tengligi, millat va elatlarning hurmat qilinishi Konstitutsiyada mustahkamlangan (4- va 19-moddalar).',
      },
      {
        id: 'c3q4',
        type: 'truefalse',
        text: 'Fuqarolar davlat hayotiga faqat olimlar ishtirok etishi mumkin.',
        options: ['To‘g‘ri', 'Buzoq'],
        correctIndex: 1,
        explanation:
          'Barcha fuqarolar saylovda qatnashish va referendumda ovoz berish orqali davlat hayotiga ishtirok etish huquqiga ega — bu cheklanmagan huquq.',
      },
      {
        id: 'c3q5',
        type: 'case',
        text: 'Vaziyat: Davlat maktablarni yopmoqchi. Konstitutsiya bu haqida nima deydi?',
        options: [
          'Davlat ta’lim tashkilotlarini rivojlantiradi, fuqarolar tanlov asosida bepul oliy ma’limot olishga haqli (51-modda)',
          'Ta’limga ruxsat yo‘q',
          'Faqat xususiy maktablar',
          'Ta’lim Konstitutsiyada umuman yo‘q',
        ],
        correctIndex: 0,
        explanation:
          '51-modda: fuqarolar davlat ta’lim tashkilotlarida tanlov asosida davlat hisobidan oliy ma’limot olishga haqlidirlar; davlat ta’limni rivojlantiradi.',
      },
      {
        id: 'c3q6',
        type: 'truefalse',
        text: 'Davlat o‘z faoliyatini qonuniylik, ijtimoiy adolat va birdamlik printsiplari asosida amalga oshiradi (14-modda).',
        options: ['To‘g‘ri', 'Buzoq'],
        correctIndex: 0,
        explanation:
          '14-modda: davlat faoliyati inson farovonligini va jamiyatning barqaror rivojlanishini ko‘zlab, qonuniylik, ijtimoiy adolat va birdamlik asosida olib boriladi.',
      },
      {
        id: 'c3q7',
        type: 'case',
        text: 'Vaziyat: Muqaddimada inson qanday e’lon qilingan?',
        options: [
          'Davlat xizmatchisi',
          'Oliy qadriyat — uning hayoti, erkinligi, sha’ni va qadri',
          'Faqat fuqaro',
          'Jamiyat xodimi',
        ],
        correctIndex: 1,
        explanation:
          'Muqaddimada inson, uning hayoti, erkinligi, sha’ni va qadri-qimmati oliy qadriyat hisoblanadi deb e’lon qilingan.',
      },
    ],
  },

  /* ================= 4-BOB — XARITA O‘YINI ================= */
  {
    id: 4,
    title: 'Xarita o‘yini',
    place: 'IV-bob: Ma’muriy-hududiy tuzilish',
    icon: '🗺️',
    mission: 'Vazifang: O‘zbekiston xaritasida to‘g‘ri viloyatni top va hududiy tuzilish savollariga javob ber.',
    intro: [
      'Sen katta xarita oldidasan. O‘zbekiston hududi jonlanadi: viloyatlar, tumanlar, shaharlar.',
      'Xarita senga bir nechta topshiriq beradi: viloyatlarni aniqla, tuzilish haqida savollarga javob ber.',
      'Xarita to‘lgan sari — ma’muriy-hududiy tuzilishni egallayasan.',
    ],
    outro: [
      'Xarita to‘ldi! 12 viloyat, Toshkent shahri va Qoraqalpog‘iston Respublikasi — hammasi joyida.',
      'Keyingi manba — «Hokimiyat saroyi»: hokimiyat tarmoqlarini joyiga yubor.',
    ],
    questions: [
      {
        id: 'c4q1',
        type: 'map',
        text: 'XARITA TOPSHIRIG‘I: Respublika maqomiga ega bo‘lgan hududni top — Qoraqalpog‘iston Respublikasi qayerda?',
        region: 'qoraqalpoq',
        explanation:
          'Qoraqalpog‘iston Respublikasi — O‘zbekiston shimoli-g‘arbida, respublika maqomiga ega: o‘z konstitutsiyasini qabul qilishi mumkin.',
      },
      {
        id: 'c4q2',
        type: 'map',
        text: 'XARITA TOPSHIRIG‘I: Davlat poytaxti — Toshkent shahrini top.',
        region: 'toshkent_sh',
        explanation:
          '6-modda: poytaxt — Toshkent shahri. U alohida ma’muriy-hududiy birlik, viloyat tarkibiga kirmaydi.',
      },
      {
        id: 'c4q3',
        type: 'map',
        text: 'XARITA TOPSHIRIG‘I: Sharqiy viloyatlardan biri — Farg‘ona viloyatini top.',
        region: 'fargona',
        explanation:
          'Farg‘ona viloyati O‘zbekiston sharqida, Farg‘ona vodiysida joylashgan — viloyatlarimizdan biri.',
      },
      {
        id: 'c4q4',
        type: 'case',
        text: 'XARITA SAVOLI: O‘zbekistonda jami nechta viloyat bor?',
        options: ['10 ta', '12 ta', '14 ta', '15 ta'],
        correctIndex: 1,
        explanation:
          'O‘zbekiston 12 viloyat, Toshkent shahri va Respublika Qoraqalpog‘istondan (jami 14 ma’muriy-hududiy birlik) iborat.',
      },
      {
        id: 'c4q5',
        type: 'case',
        text: 'XARITA SAVOLI: Qoraqalpog‘iston o‘z konstitutsiyasini qabul qilishi mumkinmi?',
        options: [
          'Yo‘q, faqat O‘zbekiston Konstitutsiyasi bo‘ladi',
          'Ha — Qoraqalpog‘iston Respublikasi maqomiga ega, o‘z konstitutsiyasini qabul qilishi mumkin',
          'Faqat bayramlarda',
          'Faqat Prezident bilan',
        ],
        correctIndex: 1,
        explanation:
          'O‘zbekiston Konstitutsiyasi Qoraqalpog‘iston Respublikasining o‘z konstitutsiyasini qabul qilish huquqini tan oladi.',
      },
      {
        id: 'c4q6',
        type: 'truefalse',
        text: 'O‘zbekiston Respublikasining davlat chegarasi va hududi yaxlit va bo‘linmas (3-modda).',
        options: ['To‘g‘ri', 'Buzoq'],
        correctIndex: 0,
        explanation: '3-modda: davlat chegarasi va hududi yaxlit va bo‘linmasdir.',
      },
      {
        id: 'c4q7',
        type: 'case',
        text: 'XARITA SAVOLI: Mahalla — bu nima?',
        options: [
          'Yolg‘izlik uyushmasi',
          'Fuqarolar o‘zi-o‘zini boshqarish organi',
          'Sud organi',
          'Bank filiali',
        ],
        correctIndex: 1,
        explanation:
          'Mahalla — fuqarolar o‘zi-o‘zini boshqarishning eng past tarmog‘i; mahalliy aholi masalalari birga hal qilinadi.',
      },
    ],
  },

  /* ================= 5-BOB — HOKIMIYATGA YO‘NALDIR ================= */
  {
    id: 5,
    title: 'Hokimiyatga yo‘naltir',
    place: 'V-bob: Davlat hokimiyatining tashkil etilishi',
    icon: '⚖️',
    mission: 'Vazifang: har bir masalani to‘g‘ri hokimiyat tarmog‘iga yo‘naltir — qonun chiqaruvchi, ijro etuvchi yoki sud.',
    intro: [
      'Sen Oliy Majlis devoniyasan: turli organlardan kelgan murojaatlar stolingda turibdi.',
      'Vazifang oddiy: har bir masalani to‘g‘ri hokimiyat tarmog‘iga yo‘naltir — qonun chiqaruvchi, ijro etuvchi yoki sud.',
      'Xato yo‘naltirish — tuzilma buziladi. To‘g‘ri yo‘naltirish — davlat silliq ishlaydi.',
    ],
    outro: [
      'Barcha murojaatlar to‘g‘ri joyiga yo‘naltirildi! Oliy Majlis, Hukumat va sudlar — har biri o‘z vazifasida.',
      'So‘nggi manba — «Kelajak qal’asi»: Konstitutsiyani o‘zgartirish tartibi.',
    ],
    questions: [
      {
        id: 'c5q1',
        type: 'route',
        text: 'MUROJAAT: «Yangi qonun loyihasini muhokama qilib, qabul qilish kerak». Qaysi hokimiyatga?',
        correctBranch: 0,
        explanation:
          'Qonunlar qabul qilish — qonun chiqaruvchi hokimiyat, ya’ni Oliy Majlis (Qonunchilik palatasi va Senat) vakolatida.',
      },
      {
        id: 'c5q2',
        type: 'route',
        text: 'MUROJAAT: «Qonunlarni bajarish, iqtisodiyot va ijtimoiy sohani boshqarish kerak». Qaysi hokimiyatga?',
        correctBranch: 1,
        explanation:
          'Ijro etuvchi hokimiyat — Vazirlar Mahkamasi (Hukumat). U qonunlarni bajarish va davlat boshqaruvi uchun javobgar.',
      },
      {
        id: 'c5q3',
        type: 'route',
        text: 'MUROJAAT: «Qonun Konstitutsiyaga mosligini aniqlash kerak». Qaysi hokimiyatga?',
        correctBranch: 2,
        explanation:
          'Konstitutsiya sudi — konstitutsiyaviy nazorat organi: qonunlar va boshqa hujjatlarning Konstitutsiyaga mosligini aniqlaydi.',
      },
      {
        id: 'c5q4',
        type: 'case',
        text: 'SAROY SAVOLI: Oliy Majlis necha palatadan iborat?',
        options: [
          'Bitta palatadan',
          'Ikki palatadan: Qonunchilik palatasi va Senat',
          'Uch palatadan',
          'Palatalari yo‘q',
        ],
        correctIndex: 1,
        explanation:
          'O‘zbekiston Oliy Majlisi ikki palatadan iborat: Qonunchilik palatasi va Senat. Ular birgalikda qonunlar qabul qiladi.',
      },
      {
        id: 'c5q5',
        type: 'case',
        text: 'SAROY SAVOLI: 2023-yilgi o‘zgarishga ko‘ra Prezidentlik muddati necha yil?',
        options: ['4 yil', '5 yil', '7 yil', '10 yil'],
        correctIndex: 2,
        explanation: '2023-yilgi o‘zgarishga ko‘ra Prezidentlik muddati 5 yildan 7 yilga uzaytirilgan.',
      },
      {
        id: 'c5q6',
        type: 'case',
        text: 'SAROY SAVOLI: Kim O‘zbekiston Respublikasining davlat boshlig‘i hisoblanadi?',
        options: ['Oliy Majlis spikeri', 'Prezident', 'Bosh vazir', 'Konstitutsiya sudi raisi'],
        correctIndex: 1,
        explanation:
          'Prezident — O‘zbekiston Respublikasining davlat boshlig‘i va Oliy Bosh qo‘mondoni; u fuqarolar tomonidan saylanadi.',
      },
      {
        id: 'c5q7',
        type: 'truefalse',
        text: 'Sudlar mustaqildir va faqat qonga bo‘ysunadi.',
        options: ['To‘g‘ri', 'Buzoq'],
        correctIndex: 0,
        explanation:
          'Sudlar mustaqildir: ular qonunga bo‘ysunadi va hech kim sud qaroriga ta’sir qila olmaydi. Yangi tahrirda bu mustahkamlangan.',
      },
      {
        id: 'c5q8',
        type: 'case',
        text: 'SAROY SAVOLI: Konstitutsiya sudi asosan nima qiladi?',
        options: [
          'Jinoyat ishlarini ko‘rib chiqadi',
          'Qonunlar va boshqa hujjatlarning Konstitutsiyaga mosligini aniqlaydi',
          'Soliq yig‘adi',
          'Maktablarni boshqaradi',
        ],
        correctIndex: 1,
        explanation:
          'Konstitutsiya sudi qonunlar, Prezident farmonlari va boshqa hujjatlarning Konstitutsiyaga mosligini aniqlaydi hamda Konstitutsiyani talqin qiladi.',
      },
    ],
  },

  /* ================= 6-BOB — SUD QARORI ================= */
  {
    id: 6,
    title: 'Sud qarori',
    place: 'VI-bob: Konstitutsiyani o‘zgartirish tartibi',
    icon: '🏛️',
    mission: 'Vazifang: konstitutsiyaviy ishlarni ko‘rib chiqish — qaror qabul qil: qonunga mosmi yoki zidmi?',
    intro: [
      'Sen Konstitutsiya sudi sudyasisan. Oldingda konstitutsiyaviy ishlar turibdi: takliflar, da’volar, murosalar.',
      'Har bir ishda qaror qabul qil: «Qonunga mos» yoki «Qonunga zid». Sababini bilish — sudyaning burchi.',
      'So‘nggi ish — eng muhimi: Konstitutsiya o‘zgartirishining o‘zi. Adolatli qaror qabul qil!',
    ],
    outro: [
      'Barcha ishlar ko‘rib chiqildi! Sen Konstitutsiya sarguzashtini yakunlading.',
      'Endi sen bilasan: Konstitutsiya — xalq irodasi, inson huquqlari kafolati va davlatning asosi.',
    ],
    questions: [
      {
        id: 'c6q1',
        type: 'case',
        text: 'ISH #1: Deputatlar «Konstitutsiyaning 1-moddasini o‘zgartiramiz» deyishmoqda. Qaroring:',
        options: [
          'Ruxsat etiladi — deputatlar xohlasa o‘zgartiradi',
          'Rad etiladi — 1-modda o‘zgartirib bo‘lmaydi (154-modda)',
          'Faqat referendumda',
          'Prezident bilan kelishilsa bo‘ladi',
        ],
        correctIndex: 1,
        explanation:
          '154-modda: Konstitutsiyaning 1-moddasi va o‘zgartirish tartibi haqidagi qoidasi o‘zgartirib bo‘lmaydi — ular Konstitutsiyaning asosi.',
      },
      {
        id: 'c6q2',
        type: 'truefalse',
        text: 'Konstitutsiyani o‘zgartirishning yo‘llaridan biri — referendum (154-modda).',
        labels: ['Qonunga mos', 'Qonunga zid'],
        options: ['Qonunga mos', 'Qonunga zid'],
        correctIndex: 0,
        explanation:
          '154-modda: Konstitutsiya konstitutsiyaviy qonun bilan (2/3 ko‘pchilik) YOKI referendum orqali o‘zgartiriladi.',
      },
      {
        id: 'c6q3',
        type: 'case',
        text: 'ISh #2: Oliy Majlis konstitutsiyaviy qonun loyihasini rad etdi. Qachon qayta kiritish mumkin?',
        options: ['Darhol ertasi kuni', 'Bir yil o‘tgandan keyin', 'Hech qachon', 'O‘n yil o‘tgandan keyin'],
        correctIndex: 1,
        explanation:
          '155-modda: Agar Oliy Majlis taklifni rad etsa, taklif bir yil o‘tgandan keyingina qayta kiritilishi mumkin.',
      },
      {
        id: 'c6q4',
        type: 'case',
        text: 'ISh #3: Yangi tahrirdagi Konstitutsiya necha moddadan iborat deb da’vo qilinmoqda?',
        options: ['128 modda', '145 modda', '155 modda', '200 modda'],
        correctIndex: 2,
        explanation:
          'Yangi tahrirdagi Konstitutsiya 6 bo‘lim, 27 bob va 155 moddadan iborat (eski tahrirda 128 modda edi).',
      },
      {
        id: 'c6q5',
        type: 'case',
        text: 'ISh #4: 2023-yil 30-aprel referendumida aholining necha foizi «ha» ovoz berdi?',
        options: ['50,1%', '75,4%', '90,2%', '99,9%'],
        correctIndex: 2,
        explanation:
          'Referendumda ovoz berganlarning 90,2% yangi tahrirdagi Konstitutsiyani qo‘llab-quvvatladi — bu xalq irodasining aniq ifodasi.',
      },
      {
        id: 'c6q6',
        type: 'truefalse',
        text: 'Konstitutsiyaviy qonun bilan o‘zgartirish uchun kamida 2/3 ko‘pchilik kerak (154-modda).',
        labels: ['Qonunga mos', 'Qonunga zid'],
        options: ['Qonunga mos', 'Qonunga zid'],
        correctIndex: 0,
        explanation:
          '154-modda: konstitutsiyaviy qonun Qonunchilik palatasi va Senat deputatlarining kamida 2/3 ko‘pchiligi bilan qabul qilinadi.',
      },
      {
        id: 'c6q7',
        type: 'case',
        text: 'ISh #5 (yakuniy): Qonun Konstitutsiyaga zid chiqdi. Sudyaning qarori qanday bo‘lishi kerak?',
        options: [
          'Qonun ustun turadi',
          'Konstitutsiya oliy yuridik kuchga ega — zid qonun qo‘llanmaydi',
          'Ikki hujjat teng',
          'Masalani xalq hal qiladi',
        ],
        correctIndex: 1,
        explanation:
          'Konstitutsiya oliy yuridik kuchga ega. Qonun yoki boshqa hujjat unga zid bo‘lsa, sud Konstitutsiya normalarini asos qilib oladi (15- va 16-moddalar).',
      },
    ],
  },
];

export const totalQuestions = chapters.reduce((s, c) => s + c.questions.length, 0);
