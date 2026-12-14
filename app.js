(function () {
  "use strict";

  const CFG = window.KURO_CONFIG;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const pad = n => String(n).padStart(2, "0");
  const isoDate = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));

  /* ============ APPLY THEME COLORS ============ */
  if (CFG.theme) {
    const root = document.documentElement;
    if (CFG.theme.accent)  root.style.setProperty("--accent", CFG.theme.accent);
    if (CFG.theme.accent2) root.style.setProperty("--accent2", CFG.theme.accent2);
  }

  /* ============ ANNOUNCEMENT ============ */
  const biz = CFG.business;
  if (biz.announce) {
    $("#announce").innerHTML = esc(biz.announce) + ' — <a href="' + biz.announceLink + '">' + esc(biz.announceCta) + '</a>';
  } else {
    $("#announce").style.display = "none";
  }

  /* ============ HERO COPY ============ */
  $("#heroTitle").innerHTML = biz.tagline.replace(/(booked online, 24\/7)/, "<em>$1</em>");
  $("#heroLead").textContent = "Instant quotes, exact job times, transparent prices. No phone tag — just pick a slot.";

  /* ============ TRUST ROW ============ */
  const trustItems = [
    "4.9★ · 380+ reviews",
    biz.warranty,
    "Free pickup & drop‑off",
    "Same‑day slots"
  ];
  $("#trustRow").innerHTML = trustItems.map(t => "<span>" + esc(t) + "</span>").join("");

  /* ============ STATS ============ */
  $("#statsRow").innerHTML = CFG.stats.map(s => {
    if (typeof s.value === "string") {
      return '<div class="stat"><b>' + esc(s.value) + '</b><span>' + esc(s.label) + "</span></div>";
    }
    return '<div class="stat"><b data-count="' + s.value + '" data-dec="' + (s.decimals || 0) +
           '" data-suffix="' + esc(s.suffix || "") + '">0</b><span>' + esc(s.label) + "</span></div>";
  }).join("");

  /* ============ SERVICES ============ */
  $("#svcGrid").innerHTML = CFG.services.map(s =>
    '<div class="svc" data-svc="' + esc(s.id) + '">' +
      '<span class="ic">' + esc(s.icon) + "</span>" +
      '<div class="svc-body">' +
        "<h4>" + esc(s.name) + "</h4>" +
        "<p>" + esc(s.desc) + "</p>" +
        '<div class="svc-meta">' +
          '<span class="dur' + (s.fast ? " fast" : "") + '">⏱ ' + esc(s.time) + "</span>" +
          '<span class="price">' + esc(s.price) + "</span>" +
        "</div>" +
      "</div>" +
    "</div>"
  ).join("");

  /* ============ TIME GUIDE ============ */
  $("#timeGuide").innerHTML = CFG.timeGuide.map(g =>
    '<div class="guide-item"><b>' + esc(g.icon) + " " + esc(g.range) + "</b><span>" + esc(g.desc) + "</span></div>"
  ).join("");

  /* ============ WHY FEATURES ============ */
  const ICONS = {
    search:   '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    star:     '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>',
    clock:    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };
  $("#whyGrid").innerHTML = CFG.features.map(f =>
    '<article class="card feature">' +
      '<div class="f-icon">' + (ICONS[f.icon] || ICONS.star) + "</div>" +
      '<span class="f-num">' + esc(f.num) + "</span>" +
      "<h3>" + esc(f.title) + "</h3>" +
      "<p>" + esc(f.desc) + "</p>" +
    "</article>"
  ).join("");

  /* ============ CHIPS ============ */
  $("#chipRow").innerHTML = CFG.chips.map(c => '<span class="chip">' + esc(c) + "</span>").join("");

  /* ============ CUSTOMER TYPE OPTIONS + TABLE ============ */
  $("#ctypeOpts").innerHTML = CFG.customerTypes.map((t, i) =>
    '<label class="ctype-opt">' +
      '<input type="radio" name="ctype" value="' + esc(t.value) + '"' + (i === 0 ? " checked" : "") + ">" +
      "<span>" + esc(t.value) + "<small>" + esc(t.short) + "</small></span>" +
    "</label>"
  ).join("");

  $("#ctypeTableBody").innerHTML = CFG.customerTypes.map(t =>
    "<tr>" +
      "<td>" + esc(t.value) + "</td>" +
      "<td>" + esc(t.short) + "</td>" +
      "<td>" + esc(t.benefits) + "</td>" +
      '<td><span class="badge ' + esc(t.level) + '">' + esc(t.priority) + "</span></td>" +
    "</tr>"
  ).join("");

  /* ============ FAQ ============ */
  $("#faqGrid").innerHTML = CFG.faq.map(f =>
    '<details class="faq-item"' + (f.open ? " open" : "") + ">" +
      "<summary>" + esc(f.q) + "</summary>" +
      '<div class="faq-body">' + esc(f.a) + "</div>" +
    "</details>"
  ).join("");

  /* ============ FOOTER ============ */
  $("#footContact").innerHTML =
    "<li>" + esc(biz.address) + "</li>" +
    "<li>" + esc(biz.city) + "</li>" +
    '<li><a href="tel:' + esc(biz.phoneRaw) + '">' + esc(biz.phone) + "</a></li>" +
    '<li><a href="mailto:' + esc(biz.email) + '">' + esc(biz.email) + "</a></li>";

  ["#urgentCall", "#ctaCall", "#stickyCall"].forEach(sel => {
    const el = $(sel); if (el) el.setAttribute("href", "tel:" + biz.phoneRaw);
  });

  /* ============ BOOKING SERVICE SELECT ============ */
  $("#bService").innerHTML = CFG.services.map(s =>
    '<option value="' + esc(s.id) + '">' + esc(s.name) + "</option>"
  ).join("") + '<option value="other">Something else</option>';

  /* ============ HOURS + LIVE STATUS ============ */
  const HOURS = CFG.hours;
  const DAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  function getStatus(now) {
    const dow = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    const today = HOURS[dow];
    if (today && hour >= today[0] && hour < today[1]) {
      return { open: true, text: "Open now — closes at " + pad(today[1]) + ":00" };
    }
    for (let i = 0; i < 8; i++) {
      const d = (dow + i) % 7;
      const h = HOURS[d];
      if (!h) continue;
      if (i === 0 && hour >= h[1]) continue;
      const label = i === 0 ? "today" : (i === 1 ? "tomorrow" : DAY_NAMES[d]);
      return { open: false, text: "Closed — opens " + label + " at " + pad(h[0]) + ":00" };
    }
    return { open: false, text: "Closed" };
  }

  function renderStatus() {
    const st = getStatus(new Date());
    const pill = $("#heroStatus");
    pill.classList.toggle("closed", !st.open);
    $("#heroStatusText").textContent = st.text;
  }
  renderStatus();
  setInterval(renderStatus, 60000);

  /* ============ AVAILABLE SLOTS ============ */
  function buildSlots() {
    const now = new Date();
    const out = [];
    for (let d = 0; d < 5 && out.length < 3; d++) {
      const date = new Date(now);
      date.setDate(now.getDate() + d);
      const dow = date.getDay();
      const hours = HOURS[dow];
      if (!hours) continue;
      for (const t of CFG.slotTimes) {
        const [h, m] = t.split(":").map(Number);
        if (d === 0) {
          const minsNow = now.getHours() * 60 + now.getMinutes();
          if (h * 60 + m <= minsNow + 45) continue;
        }
        if (h < hours[0] || h + 1 > hours[1]) continue;
        out.push({ iso: isoDate(date), time: t, dayLabel: d === 0 ? "Today" : (d === 1 ? "Tomorrow" : DAY_NAMES[dow]) });
        if (out.length >= 3) break;
      }
    }
    return out;
  }

  function renderSlots() {
    const list = $("#slotList");
    const slotsLeft = $("#slotsLeft");
    const slots = buildSlots();
    list.innerHTML = "";
    if (!slots.length) {
      list.innerHTML = '<p style="font-size:.8rem;color:var(--muted);margin:0">No online slots left this week — call us and we\'ll fit you in.</p>';
      slotsLeft.textContent = "Call us";
      return;
    }
    slotsLeft.textContent = slots.length + " open";
    slots.forEach(s => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slot-btn";
      btn.innerHTML = '<span class="day">' + s.dayLabel + '</span><span>' + s.time + '</span><span class="go">Select →</span>';
      btn.addEventListener("click", () => {
        $("#bDate").value = s.iso;
        $("#bTime").value = s.time;
        document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => $("#bName").focus({ preventScroll: true }), 550);
      });
      list.appendChild(btn);
    });
  }
  renderSlots();

  /* ============ LIVE ESTIMATOR ============ */
  const byId = {};
  CFG.services.forEach(s => { byId[s.id] = s; });
  byId.other = { name: "Something else", time: "We'll confirm", price: "Quote", mins: 0, note: "We'll give an exact time with your quote." };

  const serviceSelect = $("#bService");
  const estBar = $("#estBar");

  function updateEstimate() {
    const s = byId[serviceSelect.value] || byId.other;
    $("#estName").textContent = s.name;
    $("#estTime").textContent = s.time;
    $("#estPrice").textContent = s.price;
    $("#estNote").textContent = s.note;
    const pct = s.mins > 0 ? Math.min(100, Math.max(10, (s.mins / 480) * 100)) : 8;
    estBar.style.width = pct + "%";
  }
  serviceSelect.addEventListener("change", updateEstimate);
  updateEstimate();

  /* service cards → prefill booking */
  $$(".svc").forEach(card => {
    card.addEventListener("click", () => {
      const key = card.dataset.svc;
      if (!key || !byId[key]) return;
      serviceSelect.value = key;
      updateEstimate();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => $("#bName").focus({ preventScroll: true }), 550);
    });
  });

  /* time options */
  const timeSelect = $("#bTime");
  for (let h = 8; h <= 17; h++) {
    ["00", "30"].forEach(m => {
      if (h === 17 && m === "30") return;
      const opt = document.createElement("option");
      opt.value = h + ":" + m;
      opt.textContent = pad(h) + ":" + m;
      timeSelect.appendChild(opt);
    });
  }
  $("#bDate").min = isoDate(new Date());

  /* ============ ALERTS ============ */
  function showAlert(el, msg, type) {
    if (!el) return;
    el.textContent = msg;
    el.className = "alert show " + (type === "err" ? "err" : "ok");
  }
  function hideAlert(el) {
    if (el) el.className = "alert " + (el.classList.contains("err") ? "err" : "ok");
  }

  /* ============ BOOKING SUBMIT ============ */
  $("#bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const bookingOk = $("#bookingOk");
    const name = $("#bName").value.trim();
    const phone = $("#bPhone").value.trim();
    const email = $("#bEmail").value.trim();
    const urgent = $("#bUrgent").value === "yes";
    if (!name)  return showAlert(bookingOk, "Please enter your name.", "err");
    if (!phone) return showAlert(bookingOk, "Please enter a phone number.", "err");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAlert(bookingOk, "Please enter a valid email address.", "err");
    const ref = "KR-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    const s = byId[serviceSelect.value] || byId.other;
    showAlert(bookingOk,
      "Request received! Reference " + ref + " · " + s.name + " · " + s.time + " · " + s.price +
      (urgent ? " · URGENT — we'll call within 30 minutes." : " · We'll confirm within one working hour."),
      "ok");
    $("#bookingForm").reset();
    updateEstimate();
    bookingOk.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* ============ CUSTOMER STORAGE ============ */
  const STORE = "kuro_customers_v1";
  const SESSION = "kuro_session_v1";
  function getCustomers() {
    try { const r = JSON.parse(localStorage.getItem(STORE)); return Array.isArray(r) ? r : []; }
    catch (e) { return []; }
  }
  function saveCustomers(list) { localStorage.setItem(STORE, JSON.stringify(list)); }
  function nextId() { return "KURO-" + String(getCustomers().length + 1).padStart(4, "0"); }

  if (getCustomers().length === 0) {
    const d = CFG.demoAccount;
    saveCustomers([{ id:"KURO-0001", name:d.name, email:d.email, phone:"+1 555 0100",
      type:d.type, vehicle:d.vehicle, pass:d.password, since:new Date().toISOString() }]);
  }

  /* ============ PORTAL ============ */
  const accountCard = $("#accountCard");
  const portalGrid = $("#portalGrid");
  const navPortalBtn = $("#navPortalBtn");

  $("#demoHint").innerHTML = "<b>Demo:</b> " + esc(CFG.demoAccount.email) + " / " + esc(CFG.demoAccount.password);

  function typeBadgeClass(t) {
    const match = CFG.customerTypes.find(c => c.value === t);
    return match ? match.level : "lo";
  }

  function renderSession() {
    let session = null;
    try { session = JSON.parse(localStorage.getItem(SESSION)); } catch (e) {}
    if (session && session.id) {
      accountCard.classList.add("show");
      portalGrid.style.display = "none";
      $("#accAvatar").textContent = session.name.split(" ").map(w => w[0]).slice(0,2).join("").toUpperCase();
      $("#accName").textContent = session.name;
      $("#accEmail").textContent = session.email;
      $("#accId").textContent = session.id;
      $("#accType").innerHTML = '<span class="badge ' + typeBadgeClass(session.type) + '">' + esc(session.type) + "</span>";
      $("#accVehicle").textContent = session.vehicle || "—";
      $("#accSince").textContent = new Date(session.since).toLocaleDateString(undefined, { year:"numeric", month:"short" });
      navPortalBtn.textContent = "My Account";
    } else {
      accountCard.classList.remove("show");
      portalGrid.style.display = "";
      navPortalBtn.textContent = "Sign In";
    }
  }

  $("#registerForm").addEventListener("submit", e => {
    e.preventDefault();
    const regErr = $("#regErr"), regOk = $("#regOk");
    hideAlert(regErr); hideAlert(regOk);
    const name = $("#rName").value.trim();
    const phone = $("#rPhone").value.trim();
    const email = $("#rEmail").value.trim().toLowerCase();
    const vehicle = $("#rVehicle").value.trim();
    const pass = $("#rPass").value;
    const typeEl = $('input[name="ctype"]:checked');
    const type = typeEl ? typeEl.value : CFG.customerTypes[0].value;
    if (!name)  return showAlert(regErr, "Please enter your full name.", "err");
    if (!phone) return showAlert(regErr, "Please enter a phone number.", "err");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAlert(regErr, "Please enter a valid email address.", "err");
    if (pass.length < 6) return showAlert(regErr, "Password must be at least 6 characters.", "err");
    const customers = getCustomers();
    if (customers.some(c => c.email === email)) return showAlert(regErr, "An account with that email already exists. Try signing in.", "err");
    const customer = { id: nextId(), name, email, phone, type, vehicle: vehicle || "—", pass, since: new Date().toISOString() };
    customers.push(customer);
    saveCustomers(customers);
    showAlert(regOk, "Account created — you're signed in. Customer type: " + type, "ok");
    localStorage.setItem(SESSION, JSON.stringify({ id:customer.id, name:customer.name, email:customer.email, type:customer.type, vehicle:customer.vehicle, since:customer.since }));
    e.target.reset();
    setTimeout(renderSession, 650);
  });

  $("#loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const loginErr = $("#loginErr");
    hideAlert(loginErr);
    const email = $("#lEmail").value.trim().toLowerCase();
    const pass = $("#lPass").value;
    if (!email || !pass) return showAlert(loginErr, "Enter your email and password.", "err");
    const customer = getCustomers().find(c => c.email === email && c.pass === pass);
    if (!customer) return showAlert(loginErr, "Incorrect email or password. Try the demo account.", "err");
    localStorage.setItem(SESSION, JSON.stringify({ id:customer.id, name:customer.name, email:customer.email, type:customer.type, vehicle:customer.vehicle, since:customer.since }));
    e.target.reset();
    renderSession();
  });

  $("#logoutBtn").addEventListener("click", () => {
    localStorage.removeItem(SESSION);
    renderSession();
    document.getElementById("portal").scrollIntoView({ behavior: "smooth" });
  });

  renderSession();

  /* ============ REVIEWS MARQUEE ============ */
  function reviewCard(r) {
    return '<article class="rev"><div class="stars">★★★★★</div><p>' + esc(r.text) +
      '</p><div class="who"><span class="av">' + esc(r.initials) + '</span><div><b>' +
      esc(r.name) + '</b><small>' + esc(r.type) + "</small></div></div></article>";
  }
  const oneSet = CFG.reviews.map(reviewCard).join("");
  $("#marqueeTrack").innerHTML = oneSet + oneSet;

  /* ============ FOOTER HOURS ============ */
  $("#footHours").textContent = "Mon–Fri 8:00–18:00 · Sat 9:00–14:00 · Online booking 24/7";
  $("#year").textContent = new Date().getFullYear();

  /* ============ PROGRESS BAR ============ */
  const progress = $("#progress");
  let raf = false;
  window.addEventListener("scroll", () => {
    if (raf) return; raf = true;
    requestAnimationFrame(() => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
      raf = false;
    });
  }, { passive: true });

  /* ============ MOBILE NAV ============ */
  const navToggle = $("#navToggle"), navLinks = $("#navLinks");
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }));

  /* ============ BACK TO TOP ============ */
  const toTop = $("#toTop");
  window.addEventListener("scroll", () => { toTop.classList.toggle("show", window.scrollY > 500); }, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ============ REVEAL + COUNTERS ============ */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    $$("[data-reveal]").forEach(el => io.observe(el));

    const co = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, target = parseFloat(el.dataset.count);
        const dec = parseInt(el.dataset.dec || "0", 10);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        (function step(t) {
          const p = Math.min(1, (t - start) / 1100);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(dec) + suffix;
          if (p < 1) requestAnimationFrame(step);
        })(start);
        co.unobserve(el);
      });
    }, { threshold: 0.5 });
    $$("[data-count]").forEach(el => co.observe(el));
  } else {
    $$("[data-reveal]").forEach(el => el.classList.add("in"));
    $$("[data-count]").forEach(el => { el.textContent = el.dataset.count + (el.dataset.suffix || ""); });
  }
})();