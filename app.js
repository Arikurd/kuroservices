(function () {
  "use strict";

  const CFG = window.KURO_CONFIG;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const pad = n => String(n).padStart(2, "0");
  const isoDate = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));

  /* ============ DARK / LIGHT THEME ============ */
  const THEME_KEY = "kuro_theme_v1";

  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "light" ? "#f6f1e7" : "#000000");
    const btn = $("#themeToggle");
    if (btn) btn.setAttribute("aria-label", t === "light" ? "Switch to dark mode" : "Switch to light mode");
  }

  let currentTheme = "dark";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") currentTheme = saved;
  } catch (e) {}
  applyTheme(currentTheme);

  const themeBtn = $("#themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      currentTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(currentTheme);
      try { localStorage.setItem(THEME_KEY, currentTheme); } catch (e) {}
    });
  }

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

  /* ============ BUSINESS ============ */
  const biz = CFG.business;
  function renderAnnounce() {
    if (biz.announce) {
      $("#announce").innerHTML = esc(pick(biz.announce)) + ' — <a href="' + biz.announceLink + '">' + esc(pick(biz.announceCta)) + '</a>';
    } else {
      $("#announce").style.display = "none";
    }
  }

  /* ============ HOURS ============ */
  const HOURS = CFG.hours;
  const DAY_NAMES = {
    en: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    ku: ["یەکشەممە","دووشەممە","سێشەممە","چوارشەممە","پێنجشەممە","هەینی","شەممە"],
    ar: ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"]
  };
  function dayName(d) {
    const arr = DAY_NAMES[currentLang] || DAY_NAMES.en;
    return arr[d];
  }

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
    const title = pick(biz.heroTitle || biz.tagline);
    $("#heroTitle").innerHTML = esc(title).replace(/(booked online, 24\/7|حجزی ئۆنلاین ٢٤\/٧|الحجز عبر الإنترنت 24\/7)/, "<em>$1</em>");
    $("#trustRow").innerHTML = [
      t('hero_trust_1'), t('hero_trust_2'), t('hero_trust_3'), t('hero_trust_4')
    ].map(x => "<span>" + esc(x) + "</span>").join("");
  }

  function renderStats() {
    $("#statsRow").innerHTML = CFG.stats.map(s => {
      const lbl = pick(s.label);
      if (typeof s.value === "string") return '<div class="stat"><b>' + esc(s.value) + '</b><span>' + esc(lbl) + "</span></div>";
      return '<div class="stat"><b data-count="' + s.value + '" data-dec="' + (s.decimals || 0) + '" data-suffix="' + esc(s.suffix || "") + '">0</b><span>' + esc(lbl) + "</span></div>";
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
      "<tr><td>" + esc(pick(t2.value)) + "</td><td>" + esc(pick(t2.short)) + "</td><td>" + esc(pick(t2.benefits)) + "</td>" +
      '<td><span class="badge ' + esc(t2.level) + '">' + esc(pick(t2.priority)) + "</span></td></tr>"
    ).join("");
  }

  function renderFaq() {
    $("#faqGrid").innerHTML = CFG.faq.map(f =>
      '<details class="faq-item"' + (f.open ? " open" : "") + '><summary>' + esc(pick(f.q)) + "</summary>" +
      '<div class="faq-body">' + esc(pick(f.a)) + "</div></details>"
    ).join("");
  }

  function renderReviews() {
    function reviewCard(r) {
      return '<article class="rev"><div class="stars">★★★★★</div><p>' + esc(pick(r.text)) +
        '</p><div class="who"><span class="av">' + esc(r.initials) + '</span><div><b>' + esc(r.name) +
        '</b><small>' + esc(pick(r.type)) + "</small></div></div></article>";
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
      const label = i === 0 ? t('today') : (i === 1 ? t('tomorrow') : dayName(d));
      return { open: false, text: t('dyn_closed') + " — " + label + " " + pad(h[0]) + ":00" };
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
        out.push({
          iso: isoDate(date),
          time: t2,
          dayLabel: d === 0 ? t('day_today') : (d === 1 ? t('day_tomorrow') : dayName(date.getDay()))
        });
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
      btn.type = "button"; btn.className = "slot-btn";
      btn.innerHTML = '<span class="day">' + esc(s.dayLabel) + '</span><span>' + esc(s.time) + '</span><span class="go">' + esc(t('btn_book')) + ' →</span>';
      btn.addEventListener("click", () => {
        $("#bDate").value = s.iso; $("#bTime").value = s.time;
        document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => $("#bName").focus({ preventScroll: true }), 550);
      });
      list.appendChild(btn);
    });
  }

  /* ============ ESTIMATOR ============ */
  function updateEstimate() {
    const s = byId[$("#bService").value] || byId.other;
    $("#estName").textContent = pick(s.name);
    $("#estTime").textContent = s.time;
    $("#estPrice").textContent = s.price;
    $("#estNote").textContent = pick(s.note);
    const pct = s.mins > 0 ? Math.min(100, Math.max(10, (s.mins / 480) * 100)) : 8;
    $("#estBar").style.width = pct + "%";
  }
  $("#bService").addEventListener("change", updateEstimate);

  /* ============ ALERTS ============ */
  function showAlert(el, msg, type) {
    if (!el) return; el.textContent = msg; el.className = "alert show " + (type === "err" ? "err" : "ok");
  }
  function hideAlert(el) { if (el) el.className = "alert " + (el.classList.contains("err") ? "err" : "ok"); }

  /* ============ BOOKING ============ */
  $("#bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const ok = $("#bookingOk");
    const name = $("#bName").value.trim();
    const phone = $("#bPhone").value.trim();
    const email = $("#bEmail").value.trim();
    const urgent = $("#bUrgent").value === "yes";
    if (!name) return showAlert(ok, t('err_name'), "err");
    if (!phone) return showAlert(ok, t('err_phone'), "err");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAlert(ok, t('err_email'), "err");
    const ref = "KR-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    const s = byId[$("#bService").value] || byId.other;
    showAlert(ok, t('ok_booking') + " " + ref + " · " + pick(s.name) + " · " + s.time + " · " + s.price, "ok");
    $("#bookingForm").reset();
    updateEstimate();
    ok.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  $("#bDate").min = isoDate(new Date());

  /* ============ PORTAL ============ */
  $("#demoHint").innerHTML = "<b>" + t('portal_demo') + "</b> " + esc(CFG.demoAccount.email) + " / " + esc(CFG.demoAccount.password);

  function typeBadgeClass(typeLabel) {
    const m = CFG.customerTypes.find(c => pick(c.value) === typeLabel || c.value.en === typeLabel);
    return m ? m.level : "lo";
  }

  function renderSession() {
    let session = null; try { session = JSON.parse(localStorage.getItem(SESSION)); } catch (e) {}
    if (session && session.id) {
      accountCard.classList.add("show"); portalGrid.style.display = "none";
      $("#accAvatar").textContent = session.name.split(" ").map(w => w[0]).slice(0,2).join("").toUpperCase();
      $("#accName").textContent = session.name; $("#accEmail").textContent = session.email;
      $("#accId").textContent = session.id;
      $("#accType").innerHTML = '<span class="badge ' + typeBadgeClass(session.type) + '">' + esc(session.type) + "</span>";
      $("#accVehicle").textContent = session.vehicle || "—";
      $("#accSince").textContent = new Date(session.since).toLocaleDateString(undefined, { year:"numeric", month:"short" });
      navPortalBtn.textContent = t('btn_my_account');
    } else {
      accountCard.classList.remove("show"); portalGrid.style.display = "";
      navPortalBtn.textContent = t('btn_signin');
    }
  }

  $("#registerForm").addEventListener("submit", e => {
    e.preventDefault();
    const regErr = $("#regErr"), regOk = $("#regOk"); hideAlert(regErr); hideAlert(regOk);
    const name = $("#rName").value.trim(), phone = $("#rPhone").value.trim(),
          email = $("#rEmail").value.trim().toLowerCase(), vehicle = $("#rVehicle").value.trim(),
          pass = $("#rPass").value;
    const typeEl = $('input[name="ctype"]:checked'); const type = typeEl ? typeEl.value : pick(CFG.customerTypes[0].value);
    if (!name) return showAlert(regErr, t('err_fullname'), "err");
    if (!phone) return showAlert(regErr, t('err_phone'), "err");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAlert(regErr, t('err_email'), "err");
    if (pass.length < 6) return showAlert(regErr, t('err_pass'), "err");
    const customers = getCustomers();
    if (customers.some(c => c.email === email)) return showAlert(regErr, t('err_exists'), "err");
    const customer = { id: nextId(), name, email, phone, type, vehicle: vehicle || "—", pass, since: new Date().toISOString() };
    customers.push(customer); saveCustomers(customers);
    showAlert(regOk, t('ok_account'), "ok");
    localStorage.setItem(SESSION, JSON.stringify({ id:customer.id, name:customer.name, email:customer.email, type:customer.type, vehicle:customer.vehicle, since:customer.since }));
    e.target.reset(); setTimeout(renderSession, 650);
  });

  $("#loginForm").addEventListener("submit", e => {
    e.preventDefault(); const loginErr = $("#loginErr"); hideAlert(loginErr);
    const email = $("#lEmail").value.trim().toLowerCase(), pass = $("#lPass").value;
    if (!email || !pass) return showAlert(loginErr, t('err_login'), "err");
    const c = getCustomers().find(x => x.email === email && x.pass === pass);
    if (!c) return showAlert(loginErr, t('err_creds'), "err");
    localStorage.setItem(SESSION, JSON.stringify({ id:c.id, name:c.name, email:c.email, type:c.type, vehicle:c.vehicle, since:c.since }));
    e.target.reset(); renderSession();
  });

  $("#logoutBtn").addEventListener("click", () => {
    localStorage.removeItem(SESSION); renderSession();
    document.getElementById("portal").scrollIntoView({ behavior: "smooth" });
  });

  /* ============ DYNAMIC ============ */
  function updateDynamic() {
    const now = new Date();
    $("#dynClock").textContent = pad(now.getHours()) + ":" + pad(now.getMinutes());
    $("#dynDate").textContent = now.toLocaleDateString(currentLang === 'en' ? 'en-GB' : (currentLang === 'ku' ? 'ckb-IQ' : 'ar-IQ'), { weekday:"long", day:"numeric", month:"short" });
    const st = getStatus(now);
    $("#dynStatus").textContent = st.open ? t('dyn_open') : t('dyn_closed');
    $("#dynStatusIco").textContent = st.open ? "✦" : "○";
    $("#dynNext").textContent = st.text;
    const done = Math.min(24, 4 + Math.floor((now.getHours() - 8) * 2));
    $("#dynDone").textContent = st.open ? done : 0;
    let wait = 15;
    if (now.getHours() >= 11 && now.getHours() <= 14) wait = 35;
    if (now.getHours() >= 15) wait = 20;
    $("#dynWait").textContent = st.open ? "~" + wait + " min" : t('dyn_closed');
    $("#dynWaitNote").textContent = st.open ? t('est_live') : t('dyn_closed');
    const slots = buildSlots();
    if (slots.length) {
      $("#dynSlot").textContent = slots[0].dayLabel + " " + slots[0].time;
      $("#dynSlotNote").textContent = t('panel_open');
    } else {
      $("#dynSlot").textContent = t('panel_call_us');
      $("#dynSlotNote").textContent = t('dyn_closed');
    }
    $("#dynOpenDays").textContent = Object.values(HOURS).filter(Boolean).length;
  }

  function updateLiveBar() {
    const st = getStatus(new Date());
    $("#liveText").textContent = st.open
      ? "✦ " + t('live_open') + " · " + CFG.services.length + " " + t('live_services')
      : "○ " + t('live_closed') + " · " + st.text;
  }

  /* ============ GUIDE MODAL ============ */
  const guideModal = $("#guideModal");
  function openGuideModal(focusStep) {
    guideModal.classList.add("show");
    document.body.style.overflow = "hidden";
    if (focusStep != null) {
      const el = $$(".modal-step")[focusStep];
      if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }
  function closeGuideModal() {
    guideModal.classList.remove("show");
    document.body.style.overflow = "";
  }
  $("#guideIcon").addEventListener("click", () => openGuideModal(0));
  $("#guideModalClose").addEventListener("click", closeGuideModal);
  guideModal.addEventListener("click", e => { if (e.target === guideModal) closeGuideModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeGuideModal(); });
  $("#modalGo").addEventListener("click", closeGuideModal);

  /* ============ PROGRESS + NAV + TOP ============ */
  const progress = $("#progress"); let raf = false;
  window.addEventListener("scroll", () => {
    if (raf) return; raf = true;
    requestAnimationFrame(() => {
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%"; raf = false;
    });
  }, { passive: true });

  /* ============ MOBILE NAV ============ */
  const navToggle = $("#navToggle"), navLinks = $("#navLinks");
  navToggle.addEventListener("click", e => {
    e.stopPropagation();
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false");
  }));
  document.addEventListener("click", e => {
    if (!navLinks.classList.contains("open")) return;
    if (e.target.closest(".nav-inner")) return;
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 819) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  const toTop = $("#toTop");
  window.addEventListener("scroll", () => { toTop.classList.toggle("show", window.scrollY > 500); }, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ============ REVEAL ============ */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    $$("[data-reveal]").forEach(el => io.observe(el));
  } else {
    $$("[data-reveal]").forEach(el => el.classList.add("in"));
  }

  /* ============ MASTER RENDER ============ */
  function renderAll() {
    renderAnnounce();
    renderHero();
    renderStats();
    renderServices();
    renderTimeGuide();
    renderFeatures();
    renderChips();
    renderCustomerTypes();
    renderFaq();
    renderReviews();
    renderGuide();
    renderFooter();
    renderServiceSelect();
    renderTimeSelect();
    renderSlots();
    renderStatus();
    updateEstimate();
    updateDynamic();
    updateLiveBar();
    renderSession();
    $("#bDate").min = isoDate(new Date());
  }

  /* ============ INITIAL LANGUAGE ============ */
  let savedLang = null;
  try { savedLang = localStorage.getItem("kuro_lang_v1"); } catch (err) {}

  if (savedLang && CFG.language.available.some(l => l.code === savedLang)) {
    applyLanguage(savedLang);
  } else {
    applyLanguage(CFG.language.default || 'en');
    showLangModal();
  }

  /* ============ PERIODIC ============ */
  setInterval(() => {
    renderStatus();
    updateDynamic();
    updateLiveBar();
  }, 30000);

  /* ============ DYNAMIC CAR BACKGROUND ============ */
  const carSlides = $$(".car-bg-slide");
  let carIndex = 0;

  function showCar(i) {
    if (!carSlides.length) return;
    carIndex = (i + carSlides.length) % carSlides.length;
    carSlides.forEach((s, idx) => {
      s.classList.toggle("active", idx === carIndex);
    });
  }

  if (carSlides.length) {
    setInterval(() => showCar(carIndex + 1), 5000);
    const sectionToCar = [
      { sel: "#top",      idx: 0 },
      { sel: "#services", idx: 1 },
      { sel: "#why",      idx: 2 },
      { sel: "#portal",   idx: 3 }
    ];
    let lastScrollCar = -1;
    window.addEventListener("scroll", () => {
      const y = window.scrollY + window.innerHeight * 0.4;
      let current = 0;
      sectionToCar.forEach(item => {
        const el = document.querySelector(item.sel);
        if (el && el.offsetTop <= y) current = item.idx;
      });
      if (current !== lastScrollCar) {
        lastScrollCar = current;
        showCar(current);
      }
    }, { passive: true });
  }

})();
