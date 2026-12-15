window.KURO_CONFIG = {

  language: {
    default: 'en',
    available: [
      { code:'en', name:'English',  native:'English',  flag:'🇬🇧', dir:'ltr' },
      { code:'ku', name:'Kurdish',  native:'کوردی',    flag:'☀️', dir:'rtl' },
      { code:'ar', name:'Arabic',   native:'العربية',  flag:'🇸🇦', dir:'rtl' }
    ]
  },

  business: {
    name: "KURO Service",
    tagline: {
      en: "Your car fixed right — booked online, 24/7.",
      ku: "ئۆتۆمبێلەکەت بە دروستی چاک دەکرێت — تۆمارکردنی ئۆنلاین ٢٤/٧.",
      ar: "سيارتك تُصلح بشكل صحيح — الحجز عبر الإنترنت 24/7."
    },
    heroTitle: {
      en: "Your car fixed right — booked online, 24/7.",
       ku: "ئۆتۆمبێلەکەت بە دروستی چاک دەکرێت — تۆمارکردنی ئۆنلاین ٢٤/٧.",
      ar: "سيارتك تُصلح بشكل صحيح — الحجز عبر الإنترنت 24/7."
    },
    phone: "+1 555 010 2030",
    phoneRaw: "+15550102030",
    email: "ari@kuroservice.com",
    address: "Unit 4, 128 Chawg Road",
    city: "halabja, bawakochak 4021",
    mapQuery: "128 Harrow Road Midtown",
    warranty: {
      en: "12 months / 12,000 miles",
      ku: "١٢ مانگ / ١٢٠٠٠ میل",
      ar: "١٢ شهر / ١٢٠٠٠ ميل"
    },
    announce: {
      en: "🔧 Free diagnostic scan with any online booking this month",
      ku: "🔧 پشکنینی بێبەرامبەر بۆ هەر تۆمارکردنێکی ئۆنلاین ئەم مانگە",
      ar: "🔧 فحص تشخيصي مجاني مع أي حجز عبر الإنترنت هذا الشهر"
    },
    announceLink: "#booking",
    announceCta: {
      en: "Claim it →",
      ku: "وەریبگرە →",
      ar: "احصل عليه →"
    }
  },

  hours: { 0:null, 1:[8,18], 2:[8,18], 3:[8,18], 4:[8,18], 5:[8,18], 6:[9,14] },

  theme: { accent:"#d6bc94", accent2:"#f0e2cb" },

  stats: [
    { value:4.9, decimals:1, suffix:"★", label:{en:"Average rating",ku:"ناوەندی هەڵسەنگاندن",ar:"متوسط التقييم"} },
    { value:380, decimals:0, suffix:"+", label:{en:"Verified reviews",ku:"ڕەخنەی پشتڕاستکراو",ar:"تقييمات موثقة"} },
    { value:"24/7", label:{en:"Online booking",ku:"تۆمارکردنی ئۆنلاین",ar:"حجز عبر الإنترنت"} },
    { value:12, decimals:0, suffix:" mo", label:{en:"Work warranty",ku:"گەرەنتی کار",ar:"ضمان العمل"} }
  ],

  services: [
    { id:"oil",     icon:"🛢️", name:{en:"Oil & Filter Change",ku:"گۆڕینی زەیت و فلتەر",ar:"تغيير الزيت والفلتر"}, desc:{en:"Synthetic or conventional, all makes.",ku:"سینسەتیک یان ئاسایی، بۆ هەموو جۆرەکان.",ar:"صناعي أو عادي، لجميع الأنواع."}, time:"30–45 min", price:"from $59",  mins:38,  fast:true,  note:{en:"You can wait — there's a lounge and free Wi‑Fi.",ku:"دەتوانی چاوەڕوان بیت — هۆڵ و وایفای بێبەرامبەر هەیە.",ar:"يمكنك الانتظار — توجد صالة وواي فاي مجاني."} },
    { id:"brakes",  icon:"🛑", name:{en:"Brakes & Suspension",ku:"برێک و سێسپێنشن",ar:"الفرامل والتعليق"}, desc:{en:"Pads, rotors, shocks, alignment.",ku:"پادەکان، ڕۆتەر، شۆک، ڕێکخستن.",ar:"فحمات، أقراص، مساعدات، ضبط."}, time:"1–2 hrs", price:"from $129", mins:90,  fast:false, note:{en:"Drop‑off recommended. We'll text you when it's ready.",ku:"پێشنیار دەکەین ئۆتۆمبێلەکە بهێڵیت. کاتێک ئامادە بوو پەیوەندی دەکەین.",ar:"ينصح بترك السيارة. سنراسلك عندما تصبح جاهزة."} },
    { id:"diag",    icon:"🔍", name:{en:"Engine Diagnostics",ku:"دۆزینەوەی کێشەی بزوێنەر",ar:"تشخيص المحرك"}, desc:{en:"Check‑engine scan & written report.",ku:"پشکنینی ئامێری ئاگادارکردنەوە و ڕاپۆرتی نووسراو.",ar:"فحص محرك السيارة وتقرير مكتوب."}, time:"20–30 min", price:"Free", mins:25, fast:true, note:{en:"Quick scan — most customers wait.",ku:"پشکنینی خێرا — زۆربەی کڕیارەکان چاوەڕوان دەبن.",ar:"فحص سريع — معظم العملاء ينتظرون."} },
    { id:"ac",      icon:"❄️", name:{en:"AC & Heating",ku:"ساردکەرەوە و گەرمکەرەوە",ar:"التكييف والتدفئة"}, desc:{en:"Recharge, leak test, compressor.",ku:"پڕکردنەوە، پشکنینی دزە، کۆمپرێسەر.",ar:"إعادة تعبئة، اختبار تسرب، ضاغط."}, time:"45–90 min", price:"from $89", mins:68, fast:false, note:{en:"Waiting is fine, or drop off and collect later.",ku:"چاوەڕوانی باشە، یان ئۆتۆمبێلەکە بهێڵە و دواتر وەریبگرە.",ar:"الانتظار مناسب، أو اتركها واستلمها لاحقاً."} },
    { id:"tyres",   icon:"🛞", name:{en:"Tyres & Wheels",ku:"تایە و ڕۆدە",ar:"الإطارات والعجلات"}, desc:{en:"Fitting, balancing, puncture repair.",ku:"دانان، هاوسەنگکردن، چاککردنی کون.",ar:"تركيب، موازنة، إصلاح ثقب."}, time:"20–40 min", price:"from $25", mins:30, fast:true, note:{en:"Fast job — wait in the lounge.",ku:"کارێکی خێرا — لە هۆڵ چاوەڕوان بە.",ar:"عمل سريع — انتظر في الصالة."} },
    { id:"battery", icon:"🔋", name:{en:"Battery & Electrics",ku:"پاتری و کارەبا",ar:"البطارية والكهرباء"}, desc:{en:"Testing, replacement, alternator.",ku:"تاقیکردنەوە، گۆڕین، ئاڵتەرناتەر.",ar:"اختبار، استبدال، مولد."}, time:"30–60 min", price:"from $99", mins:45, fast:false, note:{en:"Usually same‑hour if the part is in stock.",ku:"بەزۆری هەمان کاتژمێر ئەگەر پارچەکە هەبێت.",ar:"عادة في نفس الساعة إذا كان القطعة متوفرة."} },
    { id:"timing",  icon:"⚙️", name:{en:"Timing Belt & Clutch",ku:"تایمینگ بێلت و کلاج",ar:"حزام التوقيت والدبرياج"}, desc:{en:"Major mechanical work, warrantied.",ku:"کاری میکانیکی گەورە، گەرەنتی کراو.",ar:"عمل ميكانيكي كبير، مضمون."}, time:"4–8 hrs", price:"from $349", mins:360, fast:false, note:{en:"Full‑day drop‑off. Courtesy car available on request.",ku:"بۆ تەواوی ڕۆژ بهێڵە. ئۆتۆمبێلی یارمەتی بەردەستە.",ar:"ترك السيارة ليوم كامل. سيارة بديلة متاحة عند الطلب."} },
    { id:"ppi",     icon:"📋", name:{en:"Pre‑Purchase Inspection",ku:"پشکنینی پێش کڕین",ar:"فحص ما قبل الشراء"}, desc:{en:"Full report before you buy.",ku:"ڕاپۆرتی تەواو پێش کڕین.",ar:"تقرير كامل قبل الشراء."}, time:"45–60 min", price:"$89", mins:52, fast:false, note:{en:"Report emailed to you the same day.",ku:"ڕاپۆرت هەمان ڕۆژ بە ئیمەیل دەنێردرێت.",ar:"يتم إرسال التقرير عبر البريد الإلكتروني في نفس اليوم."} }
  ],

  timeGuide: [
    { icon:"⚡", range:"30–45 min",  desc:{en:"Oil change, bulbs, wipers",ku:"گۆڕینی زەیت، گلۆپ، پاککەرەوە",ar:"تغيير زيت، مصابيح، مساحات"} },
    { icon:"🕐", range:"1–2 hrs",    desc:{en:"Brakes, battery, alignment",ku:"برێک، پاتری، ڕێکخستن",ar:"فرامل، بطارية، ضبط"} },
    { icon:"🕓", range:"Half a day", desc:{en:"AC service, diagnostics",ku:"خزمەتگوزاری ئەیسی، پشکنین",ar:"خدمة تكييف، تشخيص"} },
    { icon:"📅", range:"Full day",   desc:{en:"Timing belt, major engine",ku:"تایمینگ بێلت، بزوێنەری گەورە",ar:"حزام توقيت، محرك كبير"} }
  ],

  features: [
    { num:"01", title:{en:"Online Visibility",ku:"بینراوی ئۆنلاین",ar:"الظهور الإلكتروني"}, desc:{en:"Search \"mechanic near me\" and KURO shows up — hours, location and directions one tap away.",ku:"گەڕان بۆ \"میکانیکی نزیک من\" و کورۆ دەردەکەوێت — کاتژمێر، شوێن و ئاراستە بە یەک کلیک.",ar:"ابحث عن \"ميكانيكي قريب\" وستظهر كورو — الساعات والموقع والاتجاهات بنقرة واحدة."}, icon:"search" },
    { num:"02", title:{en:"Customer Trust",ku:"متمانەی کڕیار",ar:"ثقة العملاء"}, desc:{en:"Verified reviews, transparent prices, time estimates and real workshop photos.",ku:"ڕەخنەی پشتڕاستکراو، نرخی ڕوون، خەمڵاندنی کات و وێنەی ڕاستەقینەی دوکان.",ar:"تقييمات موثقة، أسعار شفافة، تقديرات الوقت وصور حقيقية للورشة."}, icon:"star" },
    { num:"03", title:{en:"24/7 Booking",ku:"تۆمارکردنی ٢٤/٧",ar:"حجز 24/7"}, desc:{en:"Request a quote or book a slot at 2am from your phone. No phone tag, no waiting.",ku:"داواکاری نرخ یان حجز لە کاتژمێر ٢ی شەو لە مۆبایلت. بێ تەلەفۆن، بێ چاوەڕوانی.",ar:"اطلب عرض سعر أو احجز في الساعة 2 صباحاً من هاتفك. بلا مكالمات، بلا انتظار."}, icon:"calendar" },
    { num:"04", title:{en:"Saves Staff Time",ku:"کات بۆ کارمەندان دەپارێزێت",ar:"يوفر وقت الموظفين"}, desc:{en:"Hours, location, services, prices and job times answered automatically.",ku:"کاتژمێر، شوێن، خزمەتگوزاری، نرخ و کاتی کار بە شێوەی خۆکار وەڵام دەدرێنەوە.",ar:"الساعات والموقع والخدمات والأسعار وأوقات العمل يتم الرد عليها تلقائياً."}, icon:"clock" }
  ],

  chips: [
    {en:"Clear up‑front pricing",ku:"نرخی ڕوون لە سەرەتاوە",ar:"أسعار واضحة من البداية"},
    {en:"Service history & reminders",ku:"مێژووی خزمەتگوزاری و بیرخستنەوە",ar:"سجل الخدمة والتذكيرات"},
    {en:"Pay online or in‑shop",ku:"پارەدان ئۆنلاین یان لە دوکان",ar:"الدفع عبر الإنترنت أو في المتجر"},
    {en:"Fleet & business accounts",ku:"هەژماری فڵیت و بازرگانی",ar:"حسابات الأسطول والأعمال"},
    {en:"12‑month warranty",ku:"گەرەنتی ١٢ مانگ",ar:"ضمان 12 شهراً"},
    {en:"Free pickup & drop‑off",ku:"هاتن و گەیاندنی بێبەرامبەر",ar:"استلام وتوصيل مجاني"},
    {en:"Courtesy car available",ku:"ئۆتۆمبێلی یارمەتی بەردەستە",ar:"سيارة بديلة متاحة"},
    {en:"Digital invoices",ku:"پسوولەی دیجیتاڵ",ar:"فواتير رقمية"}
  ],

  slotTimes: ["09:00", "11:30", "14:00", "16:30"],

  customerTypes: [
    { value:{en:"Individual Driver",ku:"شۆفێری تاکەکەسی",ar:"سائق فردي"}, short:{en:"1 vehicle, personal use",ku:"١ ئۆتۆمبێل، بەکارهێنانی کەسی",ar:"سيارة واحدة، استخدام شخصي"}, benefits:{en:"Standard menu pricing, online booking, service history, annual reminder",ku:"نرخی ئاسایی، حجزی ئۆنلاین، مێژووی خزمەتگوزاری، بیرخستنەوەی ساڵانە",ar:"أسعار القائمة القياسية، الحجز عبر الإنترنت، سجل الخدمة، تذكير سنوي"}, priority:{en:"Standard",ku:"ئاسایی",ar:"عادي"}, level:"lo" },
    { value:{en:"Family / Multi-Vehicle",ku:"خێزان / فرە ئۆتۆمبێل",ar:"عائلة / مركبات متعددة"}, short:{en:"2–4 vehicles at one address",ku:"٢-٤ ئۆتۆمبێل لە یەک ناونیشان",ar:"2-4 سيارات في عنوان واحد"}, benefits:{en:"10% off labour, shared account for all vehicles, combined booking slots",ku:"١٠٪ داشکاندن لە کرێی کار، هەژماری هاوبەش بۆ هەموو ئۆتۆمبێلەکان، کاتی حجزی یەکگرتوو",ar:"خصم 10% على العمالة، حساب مشترك لجميع السيارات، مواعيد حجز مجمعة"}, priority:{en:"Elevated",ku:"بەرزتر",ar:"مرتفع"}, level:"mid" },
    { value:{en:"Fleet / Business",ku:"فڵیت / بازرگانی",ar:"أسطول / أعمال"}, short:{en:"Company vehicles, vans, delivery",ku:"ئۆتۆمبێلی کۆمپانیا، ڤان، گەیاندن",ar:"سيارات الشركة، فانات، توصيل"}, benefits:{en:"Fleet dashboard, monthly consolidated invoice, dedicated contact, downtime‑first scheduling",ku:"داشبۆردی فڵیت، پسوولەی مانگانەی یەکگرتوو، پەیوەندی تایبەت، کاتخستنی پێشینە بۆ کەمکردنەوەی وەستانی کار",ar:"لوحة تحكم الأسطول، فاتورة شهرية موحدة، جهة اتصال مخصصة، جدولة تعطي الأولوية لتقليل التوقف"}, priority:{en:"Priority",ku:"پێشینە",ar:"أولوية"}, level:"hi" },
    { value:{en:"Trade / Commercial",ku:"بازرگانی / پیشەسازی",ar:"تجاري / مهني"}, short:{en:"Dealers, taxi, resellers",ku:"فرۆشیار، تەکسی، دووبارە فرۆشەر",ar:"تجار، تاكسي، باعة"}, benefits:{en:"Trade pricing, bulk job rates, pickup/drop‑off, inspection bundles",ku:"نرخی بازرگانی، نرخی کاری کۆمەڵی، هاتن/گەیاندن، پاکێجی پشکنین",ar:"أسعار التجار، أسعار الأعمال بالجملة، استلام/توصيل، حزم فحص"}, priority:{en:"Priority",ku:"پێشینە",ar:"أولوية"}, level:"hi" }
  ],

  reviews: [
    { text:{en:"Booked at 11pm from my phone, got a quote the next morning and the car was done by lunch. No phone calls, no hassle.",ku:"کاتژمێر ١١ی شەو لە مۆبایلمەوە حجزم کرد، بەیانی نرخم پێگەیشت و ئۆتۆمبێلەکە تا نیوەڕۆ تەواو بوو. بێ تەلەفۆن، بێ سەرئێشە.",ar:"حجزت في الساعة 11 مساءً من هاتفي، وصلني عرض السعر صباحاً وكانت السيارة جاهزة قبل الغداء. بلا مكالمات، بلا متاعب."}, name:"Jamie M.", type:{en:"Individual Driver",ku:"شۆفێری تاکەکەسی",ar:"سائق فردي"}, initials:"JM" },
    { text:{en:"They showed me the price and the time before starting — it didn't change by a cent. Now I bring all three family cars here.",ku:"پێش دەستپێکردن نرخ و کاتەکەیان پیشاندام — بە تەنیا سنتێک نەگۆڕا. ئێستا هەر سێ ئۆتۆمبێلی خێزانەکەم دەهێنم ئێرە.",ar:"أظهرا لي السعر والوقت قبل البدء — ولم يتغيرا قرشاً واحداً. الآن أحضر جميع سيارات العائلة الثلاث إلى هنا."}, name:"Sofia R.", type:{en:"Family / Multi‑Vehicle",ku:"خێزان / فرە ئۆتۆمبێل",ar:"عائلة / مركبات متعددة"}, initials:"SR" },
    { text:{en:"We run 14 vans. The fleet dashboard means I can see every service date in one place. Downtime has dropped noticeably.",ku:"ئێمە ١٤ ڤان بەکاردەهێنین. داشبۆردی فڵیت وامان پێدەدات هەموو بەرواری خزمەتگوزارییەک لە یەک شوێن ببینین. وەستانی کار بە ڕوونی کەمبووەتەوە.",ar:"نشغل 14 فاناً. لوحة تحكم الأسطول تتيح لي رؤية كل تواريخ الخدمة في مكان واحد. انخفض التوقف بشكل ملحوظ."}, name:"Daniel T.", type:{en:"Fleet / Business",ku:"فڵیت / بازرگانی",ar:"أسطول / أعمال"}, initials:"DT" },
    { text:{en:"Free diagnostic scan found a sensor fault another shop missed. Fixed same day and the invoice matched the quote exactly.",ku:"پشکنینی بێبەرامبەر هەڵەیەکی سێنسەری دۆزییەوە کە دوکانێکی تر لێی تێپەڕیبوو. هەمان ڕۆژ چاککرا و پسوولەکە بە تەواوی لەگەڵ نرخەکە یەکسان بوو.",ar:"وجد الفحص التشخيصي المجاني عطلاً في حساس فاته متجر آخر. تم الإصلاح في نفس اليوم وطابقت الفاتورة عرض السعر تماماً."}, name:"Marcus L.", type:{en:"Individual Driver",ku:"شۆفێری تاکەکەسی",ar:"سائق فردي"}, initials:"ML" },
    { text:{en:"Trade pricing is fair and pickup/drop‑off saves my drivers half a day. KURO is our default workshop now.",ku:"نرخی بازرگانی گونجاوە و هاتن/گەیاندن نیو ڕۆژ لە شۆفێرەکانم دەپارێزێت. کورۆ ئێستا دوکانی بنەڕەتی ئێمەیە.",ar:"أسعار التجار عادلة والاستلام/التوصيل يوفر على سائقي نصف يوم. كورو الآن هي الورشة الافتراضية لنا."}, name:"Priya K.", type:{en:"Trade / Commercial",ku:"بازرگانی / پیشەسازی",ar:"تجاري / مهني"}, initials:"PK" }
  ],

  faq: [
    { q:{en:"How long will my car be in the shop?",ku:"ئۆتۆمبێلەکەم چەند کاتێک لە دوکان دەبێت؟",ar:"كم من الوقت ستبقى سيارتي في الورشة؟"},
      a:{en:"Oil change 30–45 min · brakes 1–2 hrs · AC 45–90 min · timing belt 4–8 hrs. Every service card shows its estimate, and we confirm it when you book.",ku:"گۆڕینی زەیت ٣٠–٤٥ خولەک · برێک ١–٢ کاتژمێر · ئەیسی ٤٥–٩٠ خولەک · تایمینگ بێلت ٤–٨ کاتژمێر. هەموو کارتێکی خزمەتگوزاری خەمڵاندنەکەی نیشان دەدات، و کاتێک حجز دەکەیت پشتڕاستی دەکەینەوە.",ar:"تغيير الزيت 30–45 دقيقة · الفرامل 1–2 ساعة · التكييف 45–90 دقيقة · حزام التوقيت 4–8 ساعات. كل بطاقة خدمة توضح تقديرها، ونؤكده عند الحجز."}, open:true },
    { q:{en:"What are your opening hours?",ku:"کاتژمێرەکانی کراوەیی چەندە؟",ar:"ما هي ساعات العمل؟"},
      a:{en:"Mon–Fri 8:00–18:00, Sat 9:00–14:00, closed Sunday. Online booking works 24/7 — we confirm during opening hours.",ku:"دووشەممە–هەینی ٨:٠٠–١٨:٠٠، شەممە ٩:٠٠–١٤:٠٠، یەکشەممە داخراوە. حجزی ئۆنلاین ٢٤/٧ کاردەکات — لە کاتی کراوەیی پشتڕاستی دەکەینەوە.",ar:"الاثنين–الجمعة 8:00–18:00، السبت 9:00–14:00، الأحد مغلق. الحجز الإلكتروني يعمل 24/7 — نؤكد خلال ساعات العمل."} },
    { q:{en:"Where are you located?",ku:"شوێنی ئێوە لە کوێیە؟",ar:"أين يقع مقركم؟"},
      a:{en:"Unit 4, 128 Chawg Road, Halabja. Free customer parking on site.",ku:"یەکەی ٤، ١٢٨ شەقامی چاوگ، هەڵەبجە. پارکینگی بێبەرامبەر بۆ کڕیاران لە شوێنەکە هەیە.",ar:"الوحدة 4، 128 شارع جاوغ، حلبجة. موقف سيارات مجاني للعملاء في الموقع."} },
    { q:{en:"Do you give a quote before starting work?",ku:"پێش دەستپێکردنی کار نرخ دەدەن؟",ar:"هل تعطون عرض سعر قبل بدء العمل؟"},
      a:{en:"Always. Written quote with parts and labour broken out, plus a time estimate. We never start until you approve.",ku:"هەمیشە. نرخی نووسراو کە پارچە و کرێی کار جیاکراوەتەوە، لەگەڵ خەمڵاندنی کات. هەرگیز دەست ناکەین تا ڕەزامەندی نەدەیت.",ar:"دائماً. عرض سعر مكتوب مع تفصيل القطع والعمالة، بالإضافة إلى تقدير الوقت. لا نبدأ أبداً حتى توافق."} },
    { q:{en:"Is your work guaranteed?",ku:"کاری ئێوە گەرەنتی کراوە؟",ar:"هل عملكم مضمون؟"},
      a:{en:"Yes — 12 months or 12,000 miles on parts and labour, whichever comes first.",ku:"بەڵێ — ١٢ مانگ یان ١٢٠٠٠ میل لەسەر پارچە و کرێی کار، کامەیان زووتر بێت.",ar:"نعم — 12 شهراً أو 12,000 ميل على القطع والعمالة، أيهما يأتي أولاً."} },
    { q:{en:"Can I wait while you work on my car?",ku:"دەتوانم چاوەڕوان بم کاتێک ئۆتۆمبێلەکەم چاک دەکەن؟",ar:"هل يمكنني الانتظار أثناء العمل على سيارتي؟"},
      a:{en:"For short jobs yes — waiting lounge with free Wi‑Fi. Over two hours, drop off or ask about a courtesy car.",ku:"بۆ کارە کورتەکان بەڵێ — هۆڵی چاوەڕوانی لەگەڵ وایفای بێبەرامبەر. زیاتر لە دوو کاتژمێر، ئۆتۆمبێلەکە بهێڵە یان داوای ئۆتۆمبێلی یارمەتی بکە.",ar:"للأعمال القصيرة نعم — صالة انتظار مع واي فاي مجاني. أكثر من ساعتين، اترك السيارة أو اسأل عن سيارة بديلة."} },
    { q:{en:"Do you handle fleet or business vehicles?",ku:"ئۆتۆمبێلی فڵیت یان بازرگانی چارەسەر دەکەن؟",ar:"هل تتعاملون مع أساطيل السيارات أو سيارات الأعمال؟"},
      a:{en:"Yes. Choose \"Fleet / Business\" at sign‑up for the fleet dashboard, priority slots and monthly invoicing.",ku:"بەڵێ. لە کاتی تۆمارکردن \"فڵیت / بازرگانی\" هەڵبژێرە بۆ داشبۆردی فڵیت، کاتی پێشینە و پسوولەی مانگانە.",ar:"نعم. اختر \"أسطول / أعمال\" عند التسجيل للحصول على لوحة تحكم الأسطول ومواعيد أولوية وفواتير شهرية."} },
    { q:{en:"Can I pay online?",ku:"دەتوانم ئۆنلاین پارە بدەم؟",ar:"هل يمكنني الدفع عبر الإنترنت؟"},
      a:{en:"Card in‑shop or online through your account. A digital invoice is emailed the moment the job is done.",ku:"کارت لە دوکان یان ئۆنلاین لە ڕێگەی هەژمارەکەتەوە. پسوولەیەکی دیجیتاڵ هەمان ساتەوەختی تەواوبوونی کار بە ئیمەیل دەنێردرێت.",ar:"بطاقة في المتجر أو عبر الإنترنت من خلال حسابك. يتم إرسال فاتورة رقمية بالبريد الإلكتروني لحظة انتهاء العمل."} }
  ],

  demoAccount: { email:"demo@kuro.com", password:"demo123", name:"Demo Driver", type:"Individual Driver", vehicle:"Toyota Corolla 2018" },

  guide: [
    { icon:"👆", step:"1", title:{en:"Tap a service",ku:"خزمەتگوزارییەک هەڵبژێرە",ar:"اختر خدمة"}, desc:{en:"Pick what your car needs. Tap the card — the form fills itself.",ku:"ئەوە هەڵبژێرە کە ئۆتۆمبێلەکەت پێویستی پێیەتی. کارتەکە دابگرە — فۆرمەکە خۆی پڕدەبێتەوە.",ar:"اختر ما تحتاجه سيارتك. انقر البطاقة — يمتلئ النموذج تلقائياً."} },
    { icon:"📅", step:"2", title:{en:"Choose a time",ku:"کاتێک هەڵبژێرە",ar:"اختر وقتاً"}, desc:{en:"Pick a day and time. Gold = open. Grey = closed.",ku:"ڕۆژ و کاتێک هەڵبژێرە. زێڕین = کراوە. خۆڵەمێشی = داخراوە.",ar:"اختر يوماً ووقتاً. ذهبي = مفتوح. رمادي = مغلق."} },
    { icon:"📝", step:"3", title:{en:"Fill your name & phone",ku:"ناو و مۆبایلت پڕبکەرەوە",ar:"أدخل اسمك وهاتفك"}, desc:{en:"We only need your name, phone and email to confirm.",ku:"تەنها ناو، مۆبایل و ئیمەیلمان پێویستە بۆ پشتڕاستکردنەوە.",ar:"نحتاج فقط اسمك وهاتفك وبريدك الإلكتروني للتأكيد."} },
    { icon:"✅", step:"4", title:{en:"Send it",ku:"بینێرە",ar:"أرسله"}, desc:{en:"Tap the gold button. We call or email you within 1 hour.",ku:"دوگمەی زێڕین دابگرە. لە ماوەی ١ کاتژمێر پەیوەندی دەکەین.",ar:"انقر الزر الذهبي. سنتصل أو نرسل بريداً خلال ساعة."} },
    { icon:"🔧", step:"5", title:{en:"Bring your car",ku:"ئۆتۆمبێلەکەت بهێنە",ar:"أحضر سيارتك"}, desc:{en:"Come at your time. We fix it. You get an invoice by email.",ku:"لە کاتەکەتدا بێ. چاکی دەکەین. پسوولەی بە ئیمەیل وەردەگریت.",ar:"تعال في وقتك. نصلحها. تستلم الفاتورة عبر البريد الإلكتروني."} }
  ],

  translations: {
    en: {
      "nav_services":"Services & Times","nav_why":"Why KURO","nav_booking":"Book Online","nav_portal":"Portal","nav_guide":"How it works","nav_faq":"FAQ",
      "btn_signin":"Sign In","btn_book":"Book Now","btn_quote":"Get a free quote →","btn_guide":"How it works","btn_send_booking":"Send booking request","btn_call":"Call","btn_call_now":"Call now","btn_book_online":"Book Online →","btn_start_now":"Start now →","btn_start_booking":"Start booking →","btn_book_another":"Book another time","btn_signout":"Sign out","btn_my_account":"My Account",
      "hero_lead":"Instant quotes, exact job times, transparent prices. No phone tag — just pick a slot.",
      "hero_trust_1":"4.9★ · 380+ reviews","hero_trust_2":"12 months / 12,000 miles","hero_trust_3":"Free pickup & drop-off","hero_trust_4":"Same-day slots",
      "urgent_title":"Broken down or unsafe to drive?","urgent_desc":"Call us — same-day priority. Free pickup within 5 miles.",
      "panel_next":"Next available slots","panel_open":"open","panel_call_us":"Call us","panel_confirm":"Confirmation within 1 working hour",
      "sec_services_eyebrow":"Services & times","sec_services_title":"Prices you can see. Times you can plan around.","sec_services_desc":"Every job shows how long we need the car — most are same-day. Tap one to pre-fill your booking.",
      "sec_why_eyebrow":"Why KURO Service","sec_why_title":"Everything a modern workshop should be doing online.",
      "sec_booking_eyebrow":"Book Online","sec_booking_title":"Request a quote or book a slot — anytime.","sec_booking_desc":"Pick a service and watch the live estimate update. We confirm within one working hour.",
      "sec_portal_eyebrow":"Customer Portal","sec_portal_title":"Sign in or create your KURO account","sec_portal_desc":"We ask for a few details at sign-up so we can sort you into the right customer type.",
      "sec_reviews_eyebrow":"Customer Trust","sec_reviews_title":"What drivers say about KURO","sec_reviews_desc":"Real reviews — visible to everyone, before they ever call us.",
      "sec_dynamic_eyebrow":"Live & Dynamic","sec_dynamic_title":"Things that update by themselves","sec_dynamic_desc":"These change automatically — you don't need to touch them.",
      "sec_guide_eyebrow":"How it works","sec_guide_title":"No reading needed — just follow the icons","sec_guide_desc":"Tap any step to jump straight to the booking form.",
      "sec_faq_eyebrow":"Quick Answers","sec_faq_title":"The questions we used to get on the phone all day",
      "sec_contact_eyebrow":"Ready When You Are","sec_contact_title":"Book your slot in under 60 seconds.","sec_contact_desc":"No phone calls, no waiting on hold. We confirm within one working hour.",
      "dyn_now":"Right now","dyn_status":"Shop status","dyn_done":"Cars fixed today","dyn_wait":"Current wait","dyn_slot":"Next free slot","dyn_open_days":"Open days","dyn_open":"Open now","dyn_closed":"Closed","dyn_updated":"Updated live",
      "form_name":"Full name","form_phone":"Phone","form_email":"Email","form_vehicle":"Vehicle","form_service":"Service needed","form_date":"Preferred date","form_time":"Drop-off time","form_urgent":"Urgency","form_notes":"Describe the problem (optional)","form_any_time":"Any time","form_normal":"Normal booking","form_same_day":"Same-day needed","form_note":"By submitting you agree to be contacted about this request. We never share your details.",
      "est_live":"Live estimate","est_time":"Time in shop","est_price":"Price","est_note":"Final price confirmed before any work starts. No surprise bills.",
      "portal_signin":"Sign In","portal_signin_sub":"Access your bookings and service history.","portal_create":"Create Your Account","portal_create_sub":"Takes 30 seconds. We use these details to classify your customer type.","portal_email":"Email","portal_password":"Password","portal_demo":"Demo:","portal_ctypes":"Customer type — how should we classify you?","portal_cta":"Create account","portal_table_title":"Customer types & what each one gets","portal_table_desc":"Every account is tagged with one of these types so pricing, booking priority and perks stay correct.",
      "acc_id":"Customer ID","acc_type":"Customer Type","acc_vehicle":"Vehicle","acc_since":"Member since",
      "th_type":"Customer Type","th_who":"Who it's for","th_gets":"What you get","th_priority":"Priority",
      "live_open":"We're open","live_closed":"We're closed","live_wait":"current wait","live_services":"services available",
      "guide_modal_title":"How to book — 5 taps","guide_modal_sub":"Follow the icons. No reading needed.",
      "foot_rights":"All rights reserved.","foot_hours":"Mon–Fri 8:00–18:00 · Sat 9:00–14:00 · Online booking 24/7",
      "foot_tagline":"A modern workshop for drivers who value clear prices.","foot_services":"Services","foot_company":"Company","foot_contact":"Contact",
      "foot_l1":"Oil & filter change","foot_l2":"Brakes & suspension","foot_l3":"Engine diagnostics","foot_l4":"Fleet servicing",
      "foot_l5":"Why KURO","foot_l6":"Reviews","foot_l7":"How it works","foot_l8":"FAQ",
      "lang_modal_title":"Choose your language","lang_modal_sub":"Select the language you prefer",
      "urgency_no":"Normal booking","urgency_yes":"Same-day needed",
      "day_today":"Today","day_tomorrow":"Tomorrow","day_any":"Mon–Sat",
      "err_name":"Please enter your name.","err_phone":"Please enter a phone number.","err_email":"Please enter a valid email.",
      "err_fullname":"Please enter your full name.","err_pass":"Password must be at least 6 characters.","err_exists":"Email already exists.",
      "err_login":"Enter email and password.","err_creds":"Incorrect credentials. Try demo.",
      "ok_booking":"Request received!","ok_account":"Account created!",
      "today":"today","tomorrow":"tomorrow"
    },
    ku: {
      "nav_services":"خزمەتگوزاری و کات","nav_why":"بۆچی کورۆ","nav_booking":"بە ئۆنلاین حجز بکە","nav_portal":"پۆرتاڵ","nav_guide":"چۆن کاردەکات","nav_faq":"پرسیارە باوەکان",
      "btn_signin":"چوونەژوورەوە","btn_book":"ئێستا حجز بکە","btn_quote":"نرخی بێبەرامبەر وەربگرە →","btn_guide":"چۆن کاردەکات","btn_send_booking":"داواکاری حجز بنێرە","btn_call":"پەیوەندی","btn_call_now":"ئێستا پەیوەندی بکە","btn_book_online":"بە ئۆنلاین حجز بکە →","btn_start_now":"ئێستا دەست پێبکە →","btn_start_booking":"دەست بکە بە حجز →","btn_book_another":"کاتێکی تر حجز بکە","btn_signout":"چوونەدەرەوە","btn_my_account":"هەژمارەکەم",
      "hero_lead":"نرخی خێرا، کاتی وردی کار، نرخی ڕوون. بێ تەلەفۆن — تەنها کاتێک هەڵبژێرە.",
      "hero_trust_1":"٤.٩★ · ٣٨٠+ ڕەخنە","hero_trust_2":"١٢ مانگ / ١٢٠٠٠ میل","hero_trust_3":"هاتن و گەیاندنی بێبەرامبەر","hero_trust_4":"کاتی هەمان ڕۆژ",
      "urgent_title":"ئۆتۆمبێلەکەت تێکچووە یان شۆفێریکردنی مەترسیدارە؟","urgent_desc":"پەیوەندیمان پێوە بکە — پێشینەی هەمان ڕۆژ. هاتن و گەیاندنی بێبەرامبەر لە ماوەی ٥ میل.",
      "panel_next":"کاتە بەردەستەکانی داهاتوو","panel_open":"کراوە","panel_call_us":"پەیوەندیمان پێوە بکە","panel_confirm":"پشتڕاستکردنەوە لە ماوەی ١ کاتژمێر",
      "sec_services_eyebrow":"خزمەتگوزاری و کات","sec_services_title":"نرخەکان دەبینیت. کاتەکان دەتوانی پلانی بۆ دابنێیت.","sec_services_desc":"هەر کارێک نیشان دەدات چەند کاتمان پێویستە بۆ ئۆتۆمبێلەکە — زۆربەیان هەمان ڕۆژن. دانەیەک دابگرە بۆ پڕکردنەوەی فۆرم.",
      "sec_why_eyebrow":"بۆچی خزمەتگوزاری کورۆ","sec_why_title":"هەموو ئەو شتانەی دوکانێکی سەردەمیانە دەبێت ئۆنلاین بیکات.",
      "sec_booking_eyebrow":"بە ئۆنلاین حجز بکە","sec_booking_title":"داواکاری نرخ یان حجز بکە — هەر کاتێک.","sec_booking_desc":"خزمەتگوزارییەک هەڵبژێرە و خەمڵاندنی زیندوو ببینە. لە ماوەی یەک کاتژمێر پشتڕاست دەکەینەوە.",
      "sec_portal_eyebrow":"پۆرتاڵی کڕیار","sec_portal_title":"بچۆ ژوورەوە یان هەژماری کورۆ دروست بکە","sec_portal_desc":"چەند زانیارییەک دەپرسین لە تۆمارکردن بۆ ئەوەی پۆلێنت بکەین بۆ جۆری کڕیاری گونجاو.",
      "sec_reviews_eyebrow":"متمانەی کڕیار","sec_reviews_title":"شۆفێرەکان چی دەڵێن دەربارەی کورۆ","sec_reviews_desc":"ڕەخنەی ڕاستەقینە — بۆ هەمووان دیارە، پێش ئەوەی پەیوەندیمان پێوە بکەن.",
      "sec_dynamic_eyebrow":"زیندوو و داینامیک","sec_dynamic_title":"شتانێک کە خۆیان نوێ دەبنەوە","sec_dynamic_desc":"ئەمانە بە خۆکاری دەگۆڕێن — پێویست ناکات دەستیان لێ بدەیت.",
      "sec_guide_eyebrow":"چۆن کاردەکات","sec_guide_title":"پێویست بە خوێندنەوە نییە — تەنها شوێن ئایکۆنەکان بکەوە","sec_guide_desc":"هەر هەنگاوێک دابگرە بۆ ڕۆیشتن ڕاستەوخۆ بۆ فۆرمی حجز.",
      "sec_faq_eyebrow":"وەڵامی خێرا","sec_faq_title":"ئەو پرسیارانەی کە هەموو ڕۆژێک لە تەلەفۆنەوە دەمانپرسی",
      "sec_contact_eyebrow":"ئامادەین کاتێک تۆ ئامادەیت","sec_contact_title":"کاتەکەت حجز بکە لە کەمتر لە ٦٠ چرکە.","sec_contact_desc":"بێ تەلەفۆن، بێ چاوەڕوانی. لە ماوەی یەک کاتژمێر پشتڕاست دەکەینەوە.",
      "dyn_now":"ئێستا","dyn_status":"دۆخی دوکان","dyn_done":"ئۆتۆمبێلی چاککراو ئەمڕۆ","dyn_wait":"چاوەڕوانی ئێستا","dyn_slot":"کاتی بەردەستی داهاتوو","dyn_open_days":"ڕۆژەکانی کراوە","dyn_open":"ئێستا کراوە","dyn_closed":"داخراوە","dyn_updated":"زیندوو نوێکراوەتەوە",
      "form_name":"ناوی تەواو","form_phone":"ژمارەی مۆبایل","form_email":"ئیمەیل","form_vehicle":"ئۆتۆمبێل","form_service":"خزمەتگوزاری پێویست","form_date":"بەرواری دڵخواز","form_time":"کاتی هاتن","form_urgent":"بەپەلە","form_notes":"کێشەکە باس بکە (ئارەزوومەندانە)","form_any_time":"هەر کاتێک","form_normal":"حجزی ئاسایی","form_same_day":"پێویست بە هەمان ڕۆژ","form_note":"بە ناردنی ئەمە ڕازی دەبیت پەیوەندیمان پێوە بکەیت. هەرگیز زانیارییەکانت هاوبەش ناکەین.",
      "est_live":"خەمڵاندنی زیندوو","est_time":"کات لە دوکان","est_price":"نرخ","est_note":"نرخی کۆتایی پێش دەستپێکردنی کار پشتڕاست دەکرێتەوە. بێ پسوولەی چاوەڕواننەکراو.",
      "portal_signin":"چوونەژوورەوە","portal_signin_sub":"دەستگەیشتن بە حجزەکانت و مێژووی خزمەتگوزاری.","portal_create":"هەژمارەکەت دروست بکە","portal_create_sub":"٣٠ چرکە دەخایەنێت. ئەم زانیارییانە بەکاردەهێنین بۆ پۆلێنکردنی جۆری کڕیارت.","portal_email":"ئیمەیل","portal_password":"وشەی نهێنی","portal_demo":"نموونە:","portal_ctypes":"جۆری کڕیار — چۆن پۆلێنت بکەین؟","portal_cta":"هەژمار دروست بکە","portal_table_title":"جۆرەکانی کڕیار و هەریەکەیان چی دەگرێت","portal_table_desc":"هەر هەژمارێک بە یەکێک لەم جۆرانە نیشان دەکرێت بۆ ئەوەی نرخ، پێشینەی حجز و سوودەکان ڕاست بمێننەوە.",
      "acc_id":"ناسنامەی کڕیار","acc_type":"جۆری کڕیار","acc_vehicle":"ئۆتۆمبێل","acc_since":"ئەندام لە",
      "th_type":"جۆری کڕیار","th_who":"بۆ کێیە","th_gets":"چی دەگریت","th_priority":"پێشینە",
      "live_open":"ئێمە کراوەین","live_closed":"ئێمە داخراوین","live_wait":"چاوەڕوانی ئێستا","live_services":"خزمەتگوزاری بەردەست",
      "guide_modal_title":"چۆن حجز بکەیت — ٥ کلیک","guide_modal_sub":"شوێن ئایکۆنەکان بکەوە. پێویست بە خوێندنەوە نییە.",
      "foot_rights":"هەموو مافەکان پارێزراون.","foot_hours":"دووشەممە-هەینی ٨:٠٠-١٨:٠٠ · شەممە ٩:٠٠-١٤:٠٠ · حجزی ئۆنلاین ٢٤/٧",
      "foot_tagline":"دوکانێکی سەردەمیانە بۆ شۆفێرانی خاوەن نرخی ڕوون.","foot_services":"خزمەتگوزاری","foot_company":"کۆمپانیا","foot_contact":"پەیوەندی",
      "foot_l1":"گۆڕینی زەیت و فلتەر","foot_l2":"برێک و سێسپێنشن","foot_l3":"دۆزینەوەی کێشەی بزوێنەر","foot_l4":"خزمەتگوزاری فڵیت",
      "foot_l5":"بۆچی کورۆ","foot_l6":"ڕەخنەکان","foot_l7":"چۆن کاردەکات","foot_l8":"پرسیارە باوەکان",
      "lang_modal_title":"زمانەکەت هەڵبژێرە","lang_modal_sub":"ئەو زمانە هەڵبژێرە کە پێت خۆشە",
      "urgency_no":"حجزی ئاسایی","urgency_yes":"پێویست بە هەمان ڕۆژ",
      "day_today":"ئەمڕۆ","day_tomorrow":"بەیانی","day_any":"دووشەممە–شەممە",
      "err_name":"تکایە ناوت بنووسە.","err_phone":"تکایە ژمارەی مۆبایل بنووسە.","err_email":"تکایە ئیمەیلێکی دروست بنووسە.",
      "err_fullname":"تکایە ناوی تەواوت بنووسە.","err_pass":"وشەی نهێنی دەبێت لانیکەم ٦ پیت بێت.","err_exists":"ئەم ئیمەیلە هەیە.",
      "err_login":"ئیمەیل و وشەی نهێنی بنووسە.","err_creds":"زانیاری هەڵە. نموونەکە تاقیبکەرەوە.",
      "ok_booking":"داواکاری وەرگیرا!","ok_account":"هەژمار دروستکرا!",
      "today":"ئەمڕۆ","tomorrow":"بەیانی"
    },
    ar: {
      "nav_services":"الخدمات والأوقات","nav_why":"لماذا كورو","nav_booking":"احجز عبر الإنترنت","nav_portal":"البوابة","nav_guide":"كيف يعمل","nav_faq":"الأسئلة الشائعة",
      "btn_signin":"تسجيل الدخول","btn_book":"احجز الآن","btn_quote":"احصل على عرض مجاني →","btn_guide":"كيف يعمل","btn_send_booking":"إرسال طلب الحجز","btn_call":"اتصل","btn_call_now":"اتصل الآن","btn_book_online":"احجز عبر الإنترنت →","btn_start_now":"ابدأ الآن →","btn_start_booking":"ابدأ الحجز →","btn_book_another":"احجز وقتاً آخر","btn_signout":"تسجيل الخروج","btn_my_account":"حسابي",
      "hero_lead":"عروض أسعار فورية، أوقات عمل دقيقة، أسعار شفافة. بلا مكالمات — فقط اختر موعداً.",
      "hero_trust_1":"٤.٩★ · ٣٨٠+ تقييم","hero_trust_2":"١٢ شهر / ١٢٠٠٠ ميل","hero_trust_3":"استلام وتوصيل مجاني","hero_trust_4":"مواعيد في نفس اليوم",
      "urgent_title":"معطل أو غير آمن للقيادة؟","urgent_desc":"اتصل بنا — أولوية في نفس اليوم. استلام مجاني ضمن 5 أميال.",
      "panel_next":"المواعيد المتاحة التالية","panel_open":"مفتوح","panel_call_us":"اتصل بنا","panel_confirm":"التأكيد خلال ساعة عمل واحدة",
      "sec_services_eyebrow":"الخدمات والأوقات","sec_services_title":"أسعار يمكنك رؤيتها. أوقات يمكنك التخطيط لها.","sec_services_desc":"كل عمل يوضح كم من الوقت نحتاج السيارة — معظمها في نفس اليوم. انقر واحدة لملء الحجز.",
      "sec_why_eyebrow":"لماذا خدمة كورو","sec_why_title":"كل ما يجب على ورشة حديثة فعله عبر الإنترنت.",
      "sec_booking_eyebrow":"احجز عبر الإنترنت","sec_booking_title":"اطلب عرض سعر أو احجز موعداً — في أي وقت.","sec_booking_desc":"اختر خدمة وشاهد التقدير المباشر يتحدث. نؤكد خلال ساعة عمل واحدة.",
      "sec_portal_eyebrow":"بوابة العملاء","sec_portal_title":"سجل الدخول أو أنشئ حساب كورو","sec_portal_desc":"نطلب بعض التفاصيل عند التسجيل لتصنيفك في نوع العميل الصحيح.",
      "sec_reviews_eyebrow":"ثقة العملاء","sec_reviews_title":"ماذا يقول السائقون عن كورو","sec_reviews_desc":"تقييمات حقيقية — مرئية للجميع، قبل أن يتصلوا بنا.",
      "sec_dynamic_eyebrow":"مباشر وديناميكي","sec_dynamic_title":"أشياء تتحدث من تلقاء نفسها","sec_dynamic_desc":"هذه تتغير تلقائياً — لا تحتاج للمسها.",
      "sec_guide_eyebrow":"كيف يعمل","sec_guide_title":"لا حاجة للقراءة — فقط اتبع الأيقونات","sec_guide_desc":"انقر أي خطوة للانتقال مباشرة إلى نموذج الحجز.",
      "sec_faq_eyebrow":"إجابات سريعة","sec_faq_title":"الأسئلة التي كنا نتلقاها على الهاتف طوال اليوم",
      "sec_contact_eyebrow":"جاهزون عندما تكون جاهزاً","sec_contact_title":"احجز موعدك في أقل من ٦٠ ثانية.","sec_contact_desc":"بلا مكالمات، بلا انتظار. نؤكد خلال ساعة عمل واحدة.",
      "dyn_now":"الآن","dyn_status":"حالة المتجر","dyn_done":"سيارات تم إصلاحها اليوم","dyn_wait":"الانتظار الحالي","dyn_slot":"الموعد المتاح التالي","dyn_open_days":"أيام العمل","dyn_open":"مفتوح الآن","dyn_closed":"مغلق","dyn_updated":"محدث مباشر",
      "form_name":"الاسم الكامل","form_phone":"الهاتف","form_email":"البريد الإلكتروني","form_vehicle":"المركبة","form_service":"الخدمة المطلوبة","form_date":"التاريخ المفضل","form_time":"وقت التسليم","form_urgent":"الأولوية","form_notes":"وصف المشكلة (اختياري)","form_any_time":"أي وقت","form_normal":"حجز عادي","form_same_day":"مطلوب في نفس اليوم","form_note":"بإرسالك توافق على الاتصال بك بخصوص هذا الطلب. لا نشارك بياناتك أبداً.",
      "est_live":"تقدير مباشر","est_time":"الوقت في المتجر","est_price":"السعر","est_note":"السعر النهائي مؤكد قبل بدء أي عمل. بلا فواتير مفاجئة.",
      "portal_signin":"تسجيل الدخول","portal_signin_sub":"الوصول إلى حجوزاتك وسجل الخدمة.","portal_create":"أنشئ حسابك","portal_create_sub":"يستغرق ٣٠ ثانية. نستخدم هذه التفاصيل لتصنيف نوع العميل.","portal_email":"البريد الإلكتروني","portal_password":"كلمة المرور","portal_demo":"تجريبي:","portal_ctypes":"نوع العميل — كيف نصنفك؟","portal_cta":"إنشاء حساب","portal_table_title":"أنواع العملاء وما يحصل عليه كل واحد","portal_table_desc":"كل حساب موسوم بأحد هذه الأنواع لتبقى الأسعار وأولوية الحجز والمزايا صحيحة.",
      "acc_id":"معرف العميل","acc_type":"نوع العميل","acc_vehicle":"المركبة","acc_since":"عضو منذ",
      "th_type":"نوع العميل","th_who":"لمن هذا","th_gets":"ماذا تحصل","th_priority":"الأولوية",
      "live_open":"نحن مفتوحون","live_closed":"نحن مغلقون","live_wait":"الانتظار الحالي","live_services":"خدمات متاحة",
      "guide_modal_title":"كيف تحجز — ٥ نقرات","guide_modal_sub":"اتبع الأيقونات. لا حاجة للقراءة.",
      "foot_rights":"جميع الحقوق محفوظة.","foot_hours":"الاثنين-الجمعة ٨:٠٠-١٨:٠٠ · السبت ٩:٠٠-١٤:٠٠ · حجز إلكتروني ٢٤/٧",
      "foot_tagline":"ورشة حديثة للسائقين الذين يقدرون الأسعار الواضحة.","foot_services":"الخدمات","foot_company":"الشركة","foot_contact":"اتصل بنا",
      "foot_l1":"تغيير الزيت والفلتر","foot_l2":"الفرامل والتعليق","foot_l3":"تشخيص المحرك","foot_l4":"صيانة الأسطول",
      "foot_l5":"لماذا كورو","foot_l6":"التقييمات","foot_l7":"كيف يعمل","foot_l8":"الأسئلة الشائعة",
      "lang_modal_title":"اختر لغتك","lang_modal_sub":"اختر اللغة التي تفضلها",
      "urgency_no":"حجز عادي","urgency_yes":"مطلوب في نفس اليوم",
      "day_today":"اليوم","day_tomorrow":"غداً","day_any":"الاثنين–السبت",
      "err_name":"يرجى إدخال اسمك.","err_phone":"يرجى إدخال رقم هاتف.","err_email":"يرجى إدخال بريد إلكتروني صحيح.",
      "err_fullname":"يرجى إدخال اسمك الكامل.","err_pass":"يجب أن تكون كلمة المرور ٦ أحرف على الأقل.","err_exists":"البريد الإلكتروني موجود بالفعل.",
      "err_login":"أدخل البريد وكلمة المرور.","err_creds":"بيانات غير صحيحة. جرب الحساب التجريبي.",
      "ok_booking":"تم استلام الطلب!","ok_account":"تم إنشاء الحساب!",
      "today":"اليوم","tomorrow":"غداً"
    }
  }
};
