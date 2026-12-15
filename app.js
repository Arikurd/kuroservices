(function () {
  "use strict";

  const CFG = window.KURO_CONFIG;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const pad = n => String(n).padStart(2, "0");
  const isoDate = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));

  /* ============ LANGUAGE ============ */
  let currentLang = CFG.language.default || 'en';

  function t(key, fallback) {
    const T = CFG.translations[currentLang] || {};
    if (T[key] !== undefined) return T[key];
    const E = CFG.translations.en || {};
    if (E[key] !== undefined) return E[key];
    return fallback !== undefined ? fallback : key;
  }

  function pick(obj) {
    if (obj === null || obj === undefined) return '';
    if (typeof obj === 'string') return obj;
    return obj[currentLang] || obj.en || '';
  }

  function applyLanguage(code) {
    currentLang = code;
    const meta = CFG.language.available.find(l => l.code === code) || { dir: 'ltr' };
    document.documentElement.lang = code;
    document.documentElement.dir = meta.dir || 'ltr';
    $$('[data-i18n]').forEach(el => {
      const val = t(el.dataset.i18n);
      if (val !== undefined) el.textContent = val;
    });
    renderAll();
  }

  /* ============ LANGUAGE MODAL ============ */
  const langModal = $("#langModal");
  const langGrid  = $("#langGrid");

  function buildLangGrid() {
    langGrid.innerHTML = CFG.language.available.map(l =>
      '<button class="lang-card" data-lang="' + l.code + '">' +
        '<span class="lang-flag">' + l.flag + '</span>' +
        '<div><b>' + esc(l.native) + '</b><small>' + esc(l.name) + '</small></div>' +
      '</button>'
    ).join("");
  }
  buildLangGrid();

  langGrid.addEventListener("click", e => {
    const card = e.target.closest(".lang-card");
    if (!card) return;
    try { localStorage.setItem("kuro_lang_v1", card.dataset.lang); } catch (err) {}
    applyLanguage(card.dataset.lang);
    hideLangModal();
  });

  function showLangModal() {
    langModal.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function hideLangModal() {
    langModal.classList.remove("show");
    document.body.style.overflow = "";
  }
  $("#langIcon").addEventListener("click", showLangModal);

  /* ============ THEME ============ */
  if (CFG.theme) {
    const root = document.documentElement;
    if (CFG.theme.accent)  root.style.setProperty("--accent", CFG.theme.accent);
    if (CFG.theme.accent2) root.style.setProperty("--accent2", CFG.theme.accent2);
  }

  /* ============ BUSINESS ============ */
  const biz = CFG.business;
  if (biz.announce) {
    $("#announce").innerHTML = esc(biz.announce) + ' — <a href="' + biz.announceLink + '">' + esc(biz.announceCta) + '</a>';
  } else {
    $("#announce").style.display = "none";
  }

  /* ============ HOURS ============ */
  const HOURS = CFG.hours;
  const DAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  /* ============ CUSTOMER STORAGE ============ */
  const STORE = "kuro_customers_v1", SESSION = "kuro_session_v1";
  function getCustomers() { try { const r = JSON.parse(localStorage.getItem(STORE)); return Array.isArray(r) ? r : []; } catch (e) { return []; } }
  function saveCustomers(l) { localStorage.setItem(STORE, JSON.stringify(l)); }
  function nextId() { return "KURO-" + String(getCustomers().length + 1).padStart(4, "0"); }

  if (getCustomers().length === 0) {
    const d = CFG.demoAccount;
    saveCustomers([{ id:"KURO-0001", name:d.name, email:d.email, phone:"+1 555 0100",
      type:d.type, vehicle:d.vehicle, pass:d.password, since:new Date().toISOString() }]);
  }

  /* ============ PORTAL REFS ============ */
  const accountCard = $("#accountCard"), portalGrid = $("#portalGrid"), navPortalBtn = $("#navPortalBtn");

  /* ============ SERVICE ESTIMATOR DATA ============ */
  const byId = {}; CFG.services.forEach(s => { byId[s.id] = s; });
  byId.other = {
    name:{en:"Something else",ku:"شتێکی تر",ar:"شيء آخر"},
    time:"—", price:"—", mins:0,
    note:{en:"We'll give an exact time with your quote.",ku:"کاتی ورد لەگەڵ نرخەکە پێت دەدەین.",ar:"سنعطيك وقتاً دقيقاً مع عرض السعر."}
  };

  /* ============ RENDER ============ */
  function renderHero() {
    $("#heroTitle").innerHTML = biz.tagline.replace(/(booked online, 24\/7)/, "<em>$1</em>");
    $("#trustRow").innerHTML = [
      t('hero_trust_1'), t('hero_trust_2'), t('hero_trust_3'), t('hero_trust_4')
    ].map(x => "<span>" + esc(x) + "</span>").join("");
  }

  function renderStats() {
    $("#statsRow").innerHTML = CFG.stats.map(s => {
      if (typeof s.value === "string") return '<div class="stat"><b>' + esc(s.value) + '</b><span>' + esc(s.label) + "</span></div>";
      return '<div class="stat"><b data-count="' + s.value + '" data-dec="' + (s.decimals || 0) + '" data-suffix="' + esc(s.suffix || "") + '">0</b><span>' + esc(s.label) + "</span></div>";
    }).join("");
    $$("[data-count]").forEach(el => {
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.dec || "0", 10);
      const suffix = el.dataset.suffix || "";
      el.textContent = target.toFixed(dec) + suffix;
    });
  }

  function renderServices() {
    $("#svcGrid").innerHTML = CFG.services.map(s =>
      '<div class="svc" data-svc="' + esc(s.id) + '">' +
        '<span class="ic">' + esc(s.icon) + "</span>" +
        '<div class="svc-body">' +
          "<h4>" + esc(pick(s.name)) + "</h4><p>" + esc(pick(s.desc)) + "</p>" +
          '<div class="svc-meta"><span class="dur' + (s.fast ? " fast" : "") + '">⏱ ' + esc(s.time) + "</span>" +
          '<span class="price">' + esc(s.price) + "</span></div></div></div>"
    ).join("");

    $$(".svc").forEach(card => card.addEventListener("click", () => {
      const key = card.dataset.svc;
      if (!byId[key]) return;
      $("#bService").value = key;
      updateEstimate();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => $("#bName").focus({ preventScroll: true }), 550);
    }));
  }

  function renderTimeGuide() {
    $("#timeGuide").innerHTML = CFG.timeGuide.map(g =>
      '<div class="guide-item"><b>' + esc(g.icon) + " " + esc(g.range) + "</b><span>" + esc(pick(g.desc)) + "</span></div>"
    ).join("");
  }

  function renderFeatures() {
    const ICONS = {
      search:   '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
      star:     '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
      calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>',
      clock:    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
    };
    $("#whyGrid").innerHTML = CFG.features.map(f =>
      '<article class="card feature"><div class="f-icon">' + (ICONS[f.icon] || ICONS.star) + "</div>" +
      '<span class="f-num">' + esc(f.num) + "</span><h3>" + esc(pick(f.title)) + "</h3><p>" + esc(pick(f.desc)) + "</p></article>"
    ).join("");
  }

  function renderChips() {
    $("#chipRow").innerHTML = CFG.chips.map(c => '<span class="chip">' + esc(pick(c)) + "</span>").join("");
  }

  function renderCustomerTypes() {
    $("#ctypeOpts").innerHTML = CFG.customerTypes.map((t2, i) =>
      '<label class="ctype-opt"><input type="radio" name="ctype" value="' + esc(pick(t2.value)) + '"' + (i === 0 ? " checked" : "") + ">" +
      "<span>" + esc(pick(t2.value)) + "<small>" + esc(pick(t2.short)) + "</small></span></label>"
    ).join("");
    $("#ctypeTableBody").innerHTML = CFG.customerTypes.map(t2 =>
      "<tr><td>" + esc(pick(t2.value)) + "</td><td>" + esc(pick(t2.short)) + "</td><td>" + esc(t2.benefits) + "</td>" +
      '<td><span class="badge ' + esc(t2.level) + '">' + esc(pick(t2.priority)) + "</span></td></tr>"
    ).join("");
  }

  function renderFaq() {
    $("#faqGrid").innerHTML = CFG.faq.map(f =>
      '<details class="faq-item"' + (f.open ? " open" : "") + '><summary>' + esc(pick(f.q)) + "</summary>" +
      '<div class="faq-body">' + esc(f.a) + "</div></details>"
    ).join("");
  }

  function renderReviews() {
    function reviewCard(r) {
      return '<article class="rev"><div class="stars">★★★★★</div><p>' + esc(r.text) +
        '</p><div class="who"><span class="av">' + esc(r.initials) + '</span><div><b>' + esc(r.name) +
        '</b><small>' + esc(r.type) + "</small></div></div></article>";
    }
    const oneSet = CFG.reviews.map(reviewCard).join("");
    $("#marqueeTrack").innerHTML = oneSet + oneSet;
  }

  function renderGuide() {
    $("#guideGrid").innerHTML = CFG.guide.map((g, i) =>
      '<button class="guide-step" data-step="' + i + '">' +
        '<span class="g-icon">' + esc(g.icon) + "</span>" +
        '<span class="g-num">' + esc(g.step) + "</span>" +
        "<h3>" + esc(pick(g.title)) + "</h3>" +
        "<p>" + esc(pick(g.desc)) + "</p>" +
      "</button>"
    ).join("");
    $$(".guide-step").forEach(btn => btn.addEventListener("click", () => {
      const i = Number(btn.dataset.step);
      if (CFG.guide[i]) openGuideModal(i);
    }));
    $("#modalSteps").innerHTML = CFG.guide.map(g =>
      '<div class="modal-step"><span class="m-icon">' + esc(g.icon) + "</span>" +
      '<div><b>' + esc(g.step) + ". " + esc(pick(g.title)) + "</b><p>" + esc(pick(g.desc)) + "</p></div></div>"
    ).join("");
  }

  function renderFooter() {
    $("#footContact").innerHTML =
      "<li>" + esc(biz.address) + "</li><li>" + esc(biz.city) + "</li>" +
      '<li><a href="tel:' + esc(biz.phoneRaw) + '">' + esc(biz.phone) + "</a></li>" +
      '<li><a href="mailto:' + esc(biz.email) + '">' + esc(biz.email) + "</a></li>";
    ["#urgentCall", "#ctaCall", "#stickyCall"].forEach(sel => {
      const el = $(sel); if (el) el.setAttribute("href", "tel:" + biz.phoneRaw);
    });
    $("#year").textContent = new Date().getFullYear();
  }

  function renderServiceSelect() {
    const current = $("#bService").value;
    $("#bService").innerHTML = CFG.services.map(s =>
      '<option value="' + esc(s.id) + '">' + esc(pick(s.name)) + "</option>"
    ).join("") + '<option value="other">' + esc(t('form_service')) + '</option>';
    if (current) $("#bService").value = current;
  }

  function renderTimeSelect() {
    const current = $("#bTime").value;
    const sel = $("#bTime");
    sel.innerHTML = '<option value="">' + t('form_any_time') + '</option>';
    for (let h = 8; h <= 17; h++) ["00","30"].forEach(m => {
      if (h === 17 && m === "30") return;
      const opt = document.createElement("option"); opt.value = h + ":" + m; opt.textContent = pad(h) + ":" + m;
      sel.appendChild(opt);
    });
    if (current) sel.value = current;
  }

  /* ============ HOURS STATUS ============ */
  function getStatus(now) {
    const dow = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    const today = HOURS[dow];
    if (today && hour >= today[0] && hour < today[1]) {
      return { open: true, text: t('dyn_open') + " — " + pad(today[1]) + ":00" };
    }
    for (let i = 0; i < 8; i++) {
      const d = (dow + i) % 7, h = HOURS[d];
      if (!h) continue;
      if (i === 0 && hour >= h[1]) continue;
      const label = i === 0 ? "today" : (i === 1 ? "tomorrow" : DAY_NAMES[d]);
      return { open: false, text: t('dyn_closed') + " — " + pad(h[0]) + ":00" };
    }
    return { open: false, text: t('dyn_closed') };
  }

  function renderStatus() {
    const st = getStatus(new Date());
    $("#heroStatus").classList.toggle("closed", !st.open);
    $("#heroStatusText").textContent = st.text;
  }

  /* ============ SLOTS ============ */
  function buildSlots() {
    const now = new Date(); const out = [];
    for (let d = 0; d < 5 && out.length < 3; d++) {
      const date = new Date(now); date.setDate(now.getDate() + d);
      const hours = HOURS[date.getDay()]; if (!hours) continue;
      for (const t2 of CFG.slotTimes) {
        const [h, m] = t2.split(":").map(Number);
        if (d === 0) { const minsNow = now.getHours()*60 + now.getMinutes(); if (h*60+m <= minsNow+45) continue; }
        if (h < hours[0] || h + 1 > hours[1]) continue;
        out.push({ iso: isoDate(date), time: t2, dayLabel: d === 0 ? "Today" : (d === 1 ? "Tomorrow" : DAY_NAMES[date.getDay()]) });
        if (out.length >= 3) break;
      }
    }
    return out;
  }

  function renderSlots() {
    const list = $("#slotList"), slotsLeft = $("#slotsLeft"), slots = buildSlots();
    list.innerHTML = "";
    if (!slots.length) {
      list.innerHTML = '<p style="font-size:.8rem;color:var(--muted);margin:0">' + t('panel_call_us') + '</p>';
      slotsLeft.textContent = t('panel_call_us'); return;
    }
    slotsLeft.textContent = slots.length + " " + t('panel_open');
    slots.forEach(s => {
      const btn = document.createElement("button");
      btn.type = "button
