(function () {
  "use strict";

  const CFG = window.KURO_CONFIG;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const pad = n => String(n).padStart(2, "0");
  const isoDate = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));

  if (CFG.theme) {
    const root = document.documentElement;
    if (CFG.theme.accent)  root.style.setProperty("--accent", CFG.theme.accent);
    if (CFG.theme.accent2) root.style.setProperty("--accent2", CFG.theme.accent2);
  }

  const biz = CFG.business;
  if (biz.announce) {
    $("#announce").innerHTML = esc(biz.announce) + ' — <a href="' + biz.announceLink + '">' + esc(biz.announceCta) + '</a>';
  } else {
    $("#announce").style.display = "none";
  }

  $("#heroTitle").innerHTML = biz.tagline.replace(/(booked online, 24\/7)/, "<em>$1</em>");
  $("#heroLead").textContent = "Instant quotes, exact job times, transparent prices. No phone tag — just pick a slot.";
  $("#trustRow").innerHTML = ["4.9★ · 380+ reviews", biz.warranty, "Free pickup & drop‑off", "Same‑day slots"]
    .map(t => "<span>" + esc(t) + "</span>").join("");

  $("#statsRow").innerHTML = CFG.stats.map(s => {
    if (typeof s.value === "string") return '<div class="stat"><b>' + esc(s.value) + '</b><span>' + esc(s.label) + "</span></div>";
    return '<div class="stat"><b data-count="' + s.value + '" data-dec="' + (s.decimals || 0) +
           '" data-suffix="' + esc(s.suffix || "") + '">0</b><span>' + esc(s.label) + "</span></div>";
  }).join("");

  $("#svcGrid").innerHTML = CFG.services.map(s =>
    '<div class="svc" data-svc="' + esc(s.id) + '">' +
      '<span class="ic">' + esc(s.icon) + "</span>" +
      '<div class="svc-body">' +
        "<h4>" + esc(s.name) + "</h4><p>" + esc(s.desc) + "</p>" +
        '<div class="svc-meta"><span class="dur' + (s.fast ? " fast" : "") + '">⏱ ' + esc(s.time) + "</span>" +
        '<span class="price">' + esc(s.price) + "</span></div></div></div>"
  ).join("");

  $("#timeGuide").innerHTML = CFG.timeGuide.map(g =>
    '<div class="guide-item"><b>' + esc(g.icon) + " " + esc(g.range) + "</b><span>" + esc(g.desc) + "</span></div>"
  ).join("");

  const ICONS = {
    search:   '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    star:     '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
    calendar: '<svg
