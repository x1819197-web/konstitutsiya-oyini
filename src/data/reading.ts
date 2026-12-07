export type BlockType = 'paragraph' | 'article' | 'list' | 'fact';

export interface ReadingBlock {
  type: BlockType;
  title?: string;
  text?: string;
  items?: string[];
}

export interface ReadingSection {
  id: number;
  title: string;
  part: string;
  icon: string;
  minutes: number;
  blocks: ReadingBlock[];
}

export const readingSections: ReadingSection[] = [
  {
    id: 1,
    title: 'Asosiy printsiplar',
    part: 'Birinchi bo’lim',
    icon: '🏛️',
    minutes: 4,
    blocks: [
      {
        type: 'paragraph',
        text: 'Konstitutsiya — davlatning eng oliy huquqiy hujjati. U fuqarolarning huquqlari va erkinliklarini belgilaydi, davlat hokimiyatining tuzilishini tartibga soladi va barcha qonunlar asosini tashkil etadi. O‘zbekiston Konstitutsiyasi birinchi marta 1992-yil 8-dekabrda qabul qilingan — aynan shu kun Konstitutsiya kuni deb nishonlanadi.',
      },
      {
        type: 'fact',
        text: '2023-yil 30-aprel referendumida umumxalq ovoz berish orqali yangi tahrirdagi Konstitutsiya qabul qilingan va 1-maydan kuchga kirgan. Hozirgi Konstitutsiya 6 bo‘lim, 27 bob va 155 moddadan iborat.',
      },
      { type: 'paragraph', text: 'Birinchi bo‘lim — davlatning asosiy printsiplariga bag‘ishlangan. Eng muhimlarini ko‘rib chiqamiz.' },
      { type: 'article', title: '1-modda', text: 'O‘zbekiston — boshqaruvning respublika shakliga ega bo‘lgan suveren, demokratik, huquqiy, ijtimoiy va dunyoviy davlat.' },
      { type: 'paragraph', text: 'Bu degani: O‘zbekiston o‘z hududida mustaqil (suveren), xalq hokimiyatiga asoslangan (demokratik), qonun ustunligi asosida yashaydigan (huquqiy), fuqarolarga g‘amxo‘rlik qiladigan (ijtimoiy) va diniy qonunlarga emas, umumiy qadriyatlarga tayangan (dunyoviy) davlatdir.' },
      { type: 'article', title: '4-modda', text: 'O‘zbekiston Respublikasining davlat tili — o‘zbek tilidir.' },
      { type: 'article', title: '5-modda', text: 'Davlat ramzlari — bayroq, gerb va madhiyadir. Davlat ramzlari davlat himoyasidadir.' },
      { type: 'article', title: '6-modda', text: 'O‘zbekiston Respublikasining poytaxti — Toshkent shahri.' },
      { type: 'article', title: '7-modda', text: 'Xalq davlat hokimiyatining birdan- bir manbasi.' },
      { type: 'paragraph', text: 'Demak, davlat hokimiyati xalqdan keladi: xalq saylov va referendum orqali o‘z vakillarini tanlaydi. Hech bir kishi yoki guruh xalq nomidan xalq roziligisiz ish yurita olmaydi.' },
      { type: 'article', title: '15-modda', text: 'Konstitutsiya mamlakatning butun hududida oliy yuridik kuchga ega, to‘g‘ridan-to‘g‘ri amal qiladi va yagona huquqiy makonning asosini tashkil etadi.' },
      { type: 'paragraph', text: 'Bu — Konstitutsiyaning ustunligi printsipli. Hech qanday qonun, farmon yoki boshqa hujjat Konstitutsiyaga zid bo‘la olmaydi. Zid bo‘lsa — sud uni qo‘llamaydi.' },
      {
        type: 'list',
        title: 'Esda qolishi kerak',
        items: [
          'Konstitutsiya kuni — 8-dekabr (1992)',
          'Yangi tahrir — 2023-yil 30-aprel referendumida qabul qilingan',
          'Davlat tili — o‘zbek, poytaxt — Toshkent',
          'Ramzlar: bayroq, gerb, madhiya',
          'Xalq — davlat hokimiyatining yagona manbasi',
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Inson va fuqaroning huquqlari',
    part: 'Ikkinchi bo’lim',
    icon: '🛡️',
    minutes: 5,
    blocks: [
      { type: 'paragraph', text: 'Ikkinchi bo‘lim — Konstitutsiyaning eng katta va muhim qismi. U inson va fuqaroning asosiy huquqlari, erkinliklari va burchlariga bag‘ishlangan. 2023-yilgi tahrirda bu bo‘lim kattalashib, huquqlar soni ko‘paydi.' },
      { type: 'article', title: '19-modda', text: 'Inson huquq va erkinliklari har kimga tug‘ilganidan boshlab tegishli bo‘ladi. Barcha fuqarolar jinsi, millati, tili, dini, e’tiqodi va ijtimoiy mavqeidan qat’i nazar qonun oldida tengdir.' },
      { type: 'paragraph', text: 'Huquqlar odam tug‘ilishi bilan paydo bo‘ladi — ularni davlat bermaydi, davlat tan oladi va himoya qiladi. Konstitutsiyada insonning hayoti, erkinligi, sha’ni va qadri — oliy qadriyat deb e’lon qilingan.' },
      { type: 'fact', text: 'Yangi tahrirda o‘lim jazosi bekor qilingan va majburiy mehnat taqiqlangan.' },
      { type: 'paragraph', text: 'Shaxs erkinligi muhim kafolatga ega:' },
      {
        type: 'list',
        title: 'Shaxs erkinligi kafolatlari',
        items: [
          'Shaxs sud qarorisiz 48 soatdan ortiq saqlanishi mumkin emas',
          'Pochta xatlari, telefon suhbatlari maxfiyligi himoyalangan — faqat sud qarori bilan cheklanadi',
          'Shaxsiy ma’lumotlar yig‘ilishi va ulardan foydalanishi himoyalangan',
          'Fuqarolarni chet elga berish (ekstraditsiya) taqiqlangan',
        ],
      },
      { type: 'article', title: '20-modda', text: 'Fuqaro va davlat o‘zaro huquq va majburiyatlar bilan bog‘langan. Hech kim sud qarorisiz huquqlaridan mahrum qilinmaydi yoki cheklanmaydi.' },
      { type: 'article', title: '51-modda', text: 'Fuqarolar davlat ta’lim tashkilotlarida tanlov asosida davlat hisobidan oliy ma’limot olishga haqlidirlar.' },
      { type: 'paragraph', text: 'Huquqlar bilan birga burchlar ham bor: qonunlarga rioya qilish, soliq to‘lash, Vatan himoyasida turish, atrof-muhitni asrash, ota-ona burchini bajarish.' },
      {
        type: 'list',
        title: 'Esda qolishi kerak',
        items: [
          'Huquqlar tug‘ilganidan boshlab tegishli',
          '48 soat qoidasi — sud qarorisiz saqlash chegarasi',
          'O‘lim jazosi bekor qilingan (2023)',
          'Majburiy mehnat taqiqlangan',
          'Huquqlar bilan birga majburiyatlar ham bor',
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Jamiyat va shaxs',
    part: 'Uchinchi bo’lim',
    icon: '👪',
    minutes: 4,
    blocks: [
      { type: 'paragraph', text: 'Uchinchi bo‘lim jamiyat va shaxs o‘rtasidagi munosabatlarni tartibga soladi: oila, ta’lim, sog‘liq, mehnat, ekologiya va ijtimoiy himoya masalalari.' },
      { type: 'article', title: '14-modda', text: 'Davlat o‘z faoliyatini inson farovonligini va jamiyatning barqaror rivojlanishini ta’minlash maqsadida qonuniylik, ijtimoiy adolat va birdamlik printsiplari asosida amalga oshiradi.' },
      { type: 'article', title: '77-modda', text: 'Ota-onalar farzandlarini voyaga yetguncha boqish, tarbiyalash, sog‘lom, to‘laqonli va har tomonlama kamol topishi xususida g‘amxo‘rlik qilishga majburdir.' },
      { type: 'paragraph', text: 'Oilada muhabbat va hurmat asosiy qadriyatdir. Konstitutsiya oilani, ayol va bolalarni himoya qilish davlat kafolati ostida ekanini belgilaydi.' },
      { type: 'paragraph', text: 'Voyaga yetgan, ish qobiliyatiga ega bolalar ota-onalariga g‘amxo‘rlik qilishlari shart — bu ham Konstitutsiyada yozib qo‘yilgan.' },
      { type: 'article', title: '33-modda', text: 'Davlat jamiyat a’zolarining internet va axborot texnologiyalaridan foydalanish imkonini kafolatlaydi.' },
      { type: 'paragraph', text: 'Fuqarolar davlat boshqaruvida ham ishtirok etadi: saylovda qatnashadi, referendumda ovoz beradi, o‘z vakillarini tanlaydi.' },
      {
        type: 'list',
        title: 'Esda qolishi kerak',
        items: [
          'Davlat printsiplari: qonuniylik, ijtimoiy adolat, birdamlik',
          'Ota-onalar farzand tarbiyasi uchun javobgar',
          'Voyaga yetgan bolalar ota-onaga g‘amxo‘rlik qiladi',
          'Oilani himoya qilish — davlat kafolati',
          'Fuqarolar saylov va referendumda ishtirok etadi',
        ],
      },
    ],
  },
  {
    id: 4,
    title: 'Ma’muriy-hududiy tuzilish',
    part: 'To‘rtinchi bo’lim',
    icon: '🗺️',
    minutes: 3,
    blocks: [
      { type: 'paragraph', text: 'To‘rtinchi bo‘lim O‘zbekistonning hududiy va davlat tuzilishini belgilaydi: mamlakat qaysi birliklardan iborat, Qoraqalpog‘istonning maqomi nima, mahalla qanday tuzilma.' },
      { type: 'article', title: '3-modda', text: 'O‘zbekiston Respublikasining davlat chegarasi va hududi yaxlit va bo‘linmasdir.' },
      { type: 'fact', text: 'O‘zbekiston 12 viloyat, Toshkent shahri va Respublika Qoraqalpoq‘istondan (jami 14 ma’muriy-hududiy birlik) iborat.' },
      { type: 'paragraph', text: 'Har bir viloyatda hokim, tuman va shaharlarda mahalliy hokimiyat organlari ishlaydi. Ular aholi manfaatlarini ifoda etadi va yuqori organlar oldida mas’uldirlar.' },
      { type: 'article', title: 'Qoraqalpog‘iston maqomi', text: 'Qoraqalpog‘iston Respublikasi maqomiga ega: u o‘z konstitutsiyasini qabul qilishi mumkin, lekin O‘zbekiston Konstitutsiyasiga zid bo‘la olmaydi.' },
      { type: 'paragraph', text: 'Poytaxt Toshkent shahri — alohida ma’muriy-hududiy birlik, viloyat tarkibiga kirmaydi.' },
      {
        type: 'list',
        title: 'Esda qolishi kerak',
        items: [
          '12 viloyat + Toshkent shahri + Qoraqalpog‘iston Respublikasi',
          'Hudud yaxlit va bo‘linmas',
          'Qoraqalpog‘iston — respublika maqomida',
          'Mahalla — o‘zi-o‘zini boshqarish organi',
          'Mahalliy hokimiyat aholi oldida mas’ul',
        ],
      },
    ],
  },
  {
    id: 5,
    title: 'Davlat hokimiyatining tashkil etilishi',
    part: 'Beshinchi bo’lim',
    icon: '⚖️',
    minutes: 5,
    blocks: [
      { type: 'paragraph', text: 'Beshinchi bo‘lim — davlat hokimiyatining uch tarmog‘ini belgilaydi: qonun chiqaruvchi, ijro etuvchi va sud hokimiyati. Ular bir-birini nazorat qiladi, hokiyat bir qo‘lda to‘planmaydi.' },
      { type: 'paragraph', title: '', text: 'Qonun chiqaruvchi hokimiyat — Oliy Majlis. U ikki palatadan iborat:' },
      {
        type: 'list',
        title: 'Oliy Majlis tuzilishi',
        items: [
          'Qonunchilik palatasi — deputatlar qonunlarni muhokama qilib, qabul qiladi',
          'Senat — viloyatlar vakillaridan iborat, muhim masalalarni ko‘rib chiqadi',
        ],
      },
      { type: 'article', title: 'Prezident', text: 'Prezident — davlat boshlig‘i va Oliy Bosh qo‘mondoni. Fuqarolar tomonidan saylanadi. 2023-yilgi o‘zgarishga ko‘ra prezidentlik muddati 5 yildan 7 yilga uzaytirilgan.' },
      { type: 'article', title: 'Hukumat', text: 'Vazirlar Mahkamasi — Hukumat, ya’ni ijro etuvchi hokimiyat organi. U qonunlarni bajarish, iqtisodiyot va ijtimoiy sohani boshqarish uchun javobgar.' },
      { type: 'paragraph', text: 'Sud hokimiyati mustaqildir: sudlar faqat qonga bo‘ysunadi, hech kim sud qaroriga ta’sir qila olmaydi. Yangi tahrirda sudyalar uchun 10 yillik bir muddat belgilangan va qayta saylanish taqiqlangan.' },
      { type: 'fact', text: 'Konstitutsiya sudi — konstitutsiyaviy nazorat organi. U qonunlar, Prezident farmonlari va boshqa hujjatlarning Konstitutsiyaga mosligini aniqlaydi hamda Konstitutsiyani talqin qiladi.' },
      { type: 'article', title: '2-modda', text: 'Davlat organlari va mansabdor shaxslar jamiyat va fuqarolar oldida mas’uldirlar.' },
      {
        type: 'list',
        title: 'Esda qolishi kerak',
        items: [
          'Oliy Majlis = Qonunchilik palatasi + Senat',
          'Prezident — davlat boshlig‘i, muddati 7 yil',
          'Vazirlar Mahkamasi — ijro etuvchi hokimiyat',
          'Sudlar mustaqil, faqat qonga bo‘ysunadi',
          'Konstitutsiya sudi — konstitutsiyaviy nazorat',
        ],
      },
    ],
  },
  {
    id: 6,
    title: 'Konstitutsiyani o‘zgartirish tartibi',
    part: 'Oltinchi bo’lim',
    icon: '📜',
    minutes: 3,
    blocks: [
      { type: 'paragraph', text: 'Oltinchi bo‘lim — Konstitutsiya qanday o‘zgartirilishini belgilaydi. Bu oson jarayon emas: bu xalq irodasini ifoda etadi, shuning uchun qat’iy tartibga solingan.' },
      { type: 'article', title: '154-modda', text: 'Konstitutsiya konstitutsiyaviy qonun bilan — Qonunchilik palatasi va Senat deputatlarining kamida 2/3 ko‘pchiligi yoki referendum orqali o‘zgartiriladi.' },
      { type: 'paragraph', text: 'Ikki yo‘l bor: parlament ko‘pchiligi bilan yoki butun xalq referendumda ovoz beradi. Ikkinchi yo‘l — eng yuqori demokratik vosita.' },
      { type: 'fact', text: 'Konstitutsiyaning 1-moddasi (davlat maqomi) va 154-moddaning o‘z qoidasi o‘zgartirib bo‘lmaydi — ular Konstitutsiyaning asosi.' },
      { type: 'article', title: '155-modda', text: 'Oliy Majlis taklifni rad etsa, taklif bir yil o‘tgandan keyingina qayta kiritilishi mumkin.' },
      { type: 'paragraph', text: '2023-yil 30-aprel referendumida aholining 90,2% yangi tahrirdagi Konstitutsiyani qo‘llab-quvvatladi — bu xalq irodasining aniq ifodasi.' },
      {
        type: 'list',
        title: 'Esda qolishi kerak',
        items: [
          'O‘zgartirish: konstitutsiyaviy qonun (2/3) yoki referendum',
          '1-modda va 154-modda qoidasi o‘zgartirib bo‘lmaydi',
          'Rad etilgan taklif — 1 yildan keyin qayta kiritiladi',
          'Referendum 2023: 90,2% «ha» ovoz berdi',
          'Hozirgi Konstitutsiya: 6 bo‘lim, 27 bob, 155 modda',
        ],
      },
    ],
  },
];

export const totalReadingMinutes = readingSections.reduce((s, x) => s + x.minutes, 0);
