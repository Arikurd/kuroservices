/* ============================================================
   KURO SERVICE — SITE CONFIG
   Edit anything below, save, refresh the page. That's it.
   ============================================================ */

window.KURO_CONFIG = {

  /* ---------- BUSINESS INFO ---------- */
  business: {
    name: "KURO Service",
    tagline: "Your car fixed right — booked online, 24/7.",
    phone: "+1 555 010 2030",
    phoneRaw: "+15550102030",           // used for tel: links, no spaces
    email: "hello@kuroservice.com",
    address: "Unit 4, 128 Harrow Road",
    city: "Midtown, MT 40210",
    mapQuery: "128 Harrow Road Midtown",
    warranty: "12 months / 12,000 miles",
    announce: "🔧 Free diagnostic scan with any online booking this month",
    announceLink: "#booking",
    announceCta: "Claim it →"
  },

  /* ---------- OPENING HOURS ----------
     0 = Sunday … 6 = Saturday
     null = closed, [openHour, closeHour] = 24h clock  */
  hours: {
    0: null,
    1: [8, 18],
    2: [8, 18],
    3: [8, 18],
    4: [8, 18],
    5: [8, 18],
    6: [9, 14]
  },

  /* ---------- THEME COLORS ---------- */
  theme: {
    accent: "#ff6a1a",
    accent2: "#ffa14d"
  },

  /* ---------- HERO STATS ---------- */
  stats: [
    { value: 4.9, decimals: 1, suffix: "★", label: "Average rating" },
    { value: 380, decimals: 0, suffix: "+", label: "Verified reviews" },
    { value: "24/7", label: "Online booking" },
    { value: 12, decimals: 0, suffix: " mo", label: "Work warranty" }
  ],

  /* ---------- SERVICES ----------
     icon  = emoji shown on the card
     time  = human-readable duration
     price = display price
     mins  = approximate minutes (drives the live estimator bar)
     note  = tip shown in the estimator panel
     fast  = true → green "fast" badge  */
  services: [
    { id:"oil",     icon:"🛢️", name:"Oil & Filter Change",     desc:"Synthetic or conventional, all makes.",   time:"30–45 min", price:"from $59",  mins:38,  fast:true,  note:"You can wait — there's a lounge and free Wi‑Fi." },
    { id:"brakes",  icon:"🛑", name:"Brakes & Suspension",     desc:"Pads, rotors, shocks, alignment.",        time:"1–2 hrs",   price:"from $129", mins:90,  fast:false, note:"Drop‑off recommended. We'll text you when it's ready." },
    { id:"diag",    icon:"🔍", name:"Engine Diagnostics",      desc:"Check‑engine scan & written report.",     time:"20–30 min", price:"Free",      mins:25,  fast:true,  note:"Quick scan — most customers wait." },
    { id:"ac",      icon:"❄️", name:"AC & Heating",            desc:"Recharge, leak test, compressor.",        time:"45–90 min", price:"from $89",  mins:68,  fast:false, note:"Waiting is fine, or drop off and collect later." },
    { id:"tyres",   icon:"🛞", name:"Tyres & Wheels",          desc:"Fitting, balancing, puncture repair.",    time:"20–40 min", price:"from $25",  mins:30,  fast:true,  note:"Fast job — wait in the lounge." },
    { id:"battery", icon:"🔋", name:"Battery & Electrics",     desc:"Testing, replacement, alternator.",       time:"30–60 min", price:"from $99",  mins:45,  fast:false, note:"Usually same‑hour if the part is in stock." },
    { id:"timing",  icon:"⚙️", name:"Timing Belt & Clutch",    desc:"Major mechanical work, warrantied.",      time:"4–8 hrs",   price:"from $349", mins:360, fast:false, note:"Full‑day drop‑off. Courtesy car available on request." },
    { id:"ppi",     icon:"📋", name:"Pre‑Purchase Inspection", desc:"Full report before you buy.",             time:"45–60 min", price:"$89",       mins:52,  fast:false, note:"Report emailed to you the same day." }
  ],

  /* ---------- TIME GUIDE (the 4-box strip under services) ---------- */
  timeGuide: [
    { icon:"⚡", range:"30–45 min",  desc:"Oil change, bulbs, wipers" },
    { icon:"🕐", range:"1–2 hrs",    desc:"Brakes, battery, alignment" },
    { icon:"🕓", range:"Half a day", desc:"AC service, diagnostics" },
    { icon:"📅", range:"Full day",   desc:"Timing belt, major engine" }
  ],

  /* ---------- WHY KURO FEATURES ---------- */
  features: [
    { num:"01", title:"Online Visibility",   desc:"Search \"mechanic near me\" and KURO shows up — hours, location and directions one tap away.", icon:"search" },
    { num:"02", title:"Customer Trust",      desc:"Verified reviews, transparent prices, time estimates and real workshop photos.", icon:"star" },
    { num:"03", title:"24/7 Booking",        desc:"Request a quote or book a slot at 2am from your phone. No phone tag, no waiting.", icon:"calendar" },
    { num:"04", title:"Saves Staff Time",    desc:"Hours, location, services, prices and job times answered automatically.", icon:"clock" }
  ],

  /* ---------- EXTRA TRUST CHIPS ---------- */
  chips: [
    "Clear up‑front pricing",
    "Service history & reminders",
    "Pay online or in‑shop",
    "Fleet & business accounts",
    "12‑month warranty",
    "Free pickup & drop‑off",
    "Courtesy car available",
    "Digital invoices"
  ],

  /* ---------- BOOKING SLOT OPTIONS ---------- */
  slotTimes: ["09:00", "11:30", "14:00", "16:30"],

  /* ---------- CUSTOMER TYPES ---------- */
  customerTypes: [
    { value:"Individual Driver",      short:"1 vehicle, personal use",         benefits:"Standard menu pricing, online booking, service history, annual reminder", priority:"Standard", level:"lo" },
    { value:"Family / Multi-Vehicle", short:"2–4 vehicles at one address",     benefits:"10% off labour, shared account for all vehicles, combined booking slots", priority:"Elevated", level:"mid" },
    { value:"Fleet / Business",       short:"Company vehicles, vans, delivery",benefits:"Fleet dashboard, monthly consolidated invoice, dedicated contact, downtime‑first scheduling", priority:"Priority", level:"hi" },
    { value:"Trade / Commercial",     short:"Dealers, taxi, resellers",        benefits:"Trade pricing, bulk job rates, pickup/drop‑off, inspection bundles", priority:"Priority", level:"hi" }
  ],

  /* ---------- REVIEWS (marquee) ---------- */
  reviews: [
    { text:"Booked at 11pm from my phone, got a quote the next morning and the car was done by lunch. No phone calls, no hassle.", name:"Jamie M.", type:"Individual Driver", initials:"JM" },
    { text:"They showed me the price and the time before starting — it didn't change by a cent. Now I bring all three family cars here.", name:"Sofia R.", type:"Family / Multi‑Vehicle", initials:"SR" },
    { text:"We run 14 vans. The fleet dashboard means I can see every service date in one place. Downtime has dropped noticeably.", name:"Daniel T.", type:"Fleet / Business", initials:"DT" },
    { text:"Free diagnostic scan found a sensor fault another shop missed. Fixed same day and the invoice matched the quote exactly.", name:"Marcus L.", type:"Individual Driver", initials:"ML" },
    { text:"Trade pricing is fair and pickup/drop‑off saves my drivers half a day. KURO is our default workshop now.", name:"Priya K.", type:"Trade / Commercial", initials:"PK" }
  ],

  /* ---------- FAQ ---------- */
  faq: [
    { q:"How long will my car be in the shop?", a:"Oil change 30–45 min · brakes 1–2 hrs · AC 45–90 min · timing belt 4–8 hrs. Every service card shows its estimate, and we confirm it when you book.", open:true },
    { q:"What are your opening hours?",          a:"Mon–Fri 8:00–18:00, Sat 9:00–14:00, closed Sunday. Online booking works 24/7 — we confirm during opening hours." },
    { q:"Where are you located?",                a:"Unit 4, 128 Harrow Road, Midtown. Free customer parking on site, 6 min from Midtown rail station." },
    { q:"Do you give a quote before starting work?", a:"Always. Written quote with parts and labour broken out, plus a time estimate. We never start until you approve." },
    { q:"Is your work guaranteed?",              a:"Yes — 12 months or 12,000 miles on parts and labour, whichever comes first." },
    { q:"Can I wait while you work on my car?",  a:"For short jobs yes — waiting lounge with free Wi‑Fi. Over two hours, drop off or ask about a courtesy car." },
    { q:"Do you handle fleet or business vehicles?", a:"Yes. Choose \"Fleet / Business\" at sign‑up for the fleet dashboard, priority slots and monthly invoicing." },
    { q:"Can I pay online?",                     a:"Card in‑shop or online through your account. A digital invoice is emailed the moment the job is done." }
  ],

  /* ---------- DEMO ACCOUNT ---------- */
  demoAccount: {
    email: "demo@kuro.com",
    password: "demo123",
    name: "Demo Driver",
    type: "Individual Driver",
    vehicle: "Toyota Corolla 2018"
  }

},

  /* ---------- GUIDE (for people who can't read well) ---------- */
  guide: [
    { icon:"👆", step:"1", title:"Tap a service", desc:"Pick what your car needs. Tap the card — the form fills itself." },
    { icon:"📅", step:"2", title:"Choose a time", desc:"Pick a day and time. Green = open. Grey = closed." },
    { icon:"📝", step:"3", title:"Fill your name & phone", desc:"We only need your name, phone and email to confirm." },
    { icon:"✅", step:"4", title:"Send it", desc:"Tap the orange button. We call or email you within 1 hour." },
    { icon:"🔧", step:"5", title:"Bring your car", desc:"Come at your time. We fix it. You get an invoice by email." }
  ]
};
