/* Circuitarium round 3 · V1 "C-layout in Cinema black". No dependencies, no external requests. */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const plain = s => String(s ?? "").replace(/[{}]/g, "");
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

const SC = { 0: "#f2f4f8", 1: "#ff5d52", 2: "#ff8c2a", 3: "#ffd23f", 4: "#2ecc71", 5: "#3ec6ff", 6: "#4a7dff", 7: "#9b5cff" };
const LT = { 5: "#5fa8c4", 6: "#6f8fe0", 7: "#9a7be0" };   /* unreleased series: muted tint of the series colour */
/* the part's own video (episodes.json lang block "video", added by site_sync once the part is public). No embeds. */
/* MEDIA_ABS_OK */
const vsrc = x => { const v = x && x.v && x.v.video ? String(x.v.video) : ""; return !v ? "" : /^https:\/\//.test(v) ? v : "/" + v.replace(/^\//, ""); };
const SIM = 24, SIM_D = 144;

const ruPl = (n, one, few, many) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many; };
const T = {
  ru: {
    skip: "К содержанию", navCourse: "Курс", navApps: "Попробуйте", sections: "Разделы",
    season: (n, nm) => `Сезон ${n} · ${nm}`, h1: "Как работает чип", sub: "От одного транзистора до калькулятора",
    cont: "Продолжить", start: "Смотреть с начала", rewatch: "Пересмотреть", left: s => `осталось ${s}`, min: m => `${m} мин`,
    doneMeta: "Вы посмотрели всё, что вышло", watch: "Смотреть", newPart: "Новая часть", newShort: "Новая",
    binLink: "Двоичный счётчик", counter: "Двоичный счётчик", full: "На весь экран", reset: "Сбросить", plus: "Прибавить один", bits: "Биты",
    bit: (v, on) => `Бит ${v}: ${on ? 1 : 0}`, zeros: "все нули",
    map: "Карта курса", of: (a, b) => `${a} из ${b}`,
    sMeta: (n, p) => `Серия ${n} · ${p} ${ruPl(p, "часть", "части", "частей")}`, parts: p => `${p} ${ruPl(p, "часть", "части", "частей")}`,
    q: s => `Начинается с вопроса: «${s}»`, nextParts: l => `Дальше: ${l}`, later: "Дальше в курсе",
    tryRow: s => `Попробуйте: ${s}`, appsH: "Попробуйте сами", appsSub: "Маленькие инструменты к сериям. Открываются одним касанием.",
    appsNext: l => `Следующие выйдут вместе с сериями ${l}.`, and: "и", forEp: n => `К серии ${n}`,
    partOf: (k, n) => `Часть ${k} из ${n}`, seen: "просмотрено",
    coverLabel: (k, t, s) => `${k}. ${t}${s ? ". Просмотрено" : ""}`,
    endTitle: "Вы посмотрели всё, что вышло.", endText: "Новая часть выходит каждый день.", toCourse: "К курсу",
    footer: "Новая часть каждый день.", privacy: "Конфиденциальность", resetProgress: "Сбросить прогресс",
    siteSoon: "Скоро на сайте", loadErr: "Не удалось загрузить видео", watchOn: "Смотреть:",
    alsoIG: "Также в Instagram", share: "Поделиться", cancel: "Отмена", nextIn: s => `Следующая часть через ${s}`,
    close: "Закрыть", sound: "Звук", prev: "Предыдущая", next: "Следующая", player: "Плеер",
    fail: "Не удалось загрузить список частей.", reload: "Обновить страницу", here: "вы здесь",
    shPrev: "Назад по серии", shNext: "Дальше по серии",
    soon: "скоро", soonLabel: (k, t) => `${k}. ${t ? `${t}${/[?!.…]$/.test(t) ? "" : "."} ` : ""}Скоро, пока нельзя посмотреть`,
    title: "Circuitarium — как работает чип",
    chips: "Чипы", topicsNav: "Темы", newAny: "Новое", newAnyShort: "Новое:", eps: n => `${n} ${ruPl(n, "выпуск", "выпуска", "выпусков")}`,
    whole: "Серия целиком", fullNum: n => `Серия ${n} целиком`, fullPn: n => `серия ${n} целиком`,
    nextFull: (n, s) => `Дальше: серия ${n} целиком, через ${s}`, nextNum: (k, s) => `Дальше: ${k}, через ${s}`,
    topicEnd: "Пока это всё.", topicEndText: "Новые выпуски появятся здесь.",
  },
  en: {
    skip: "Skip to content", navCourse: "Course", navApps: "Try it", sections: "Sections",
    season: (n, nm) => `Season ${n} · ${nm}`, h1: "How a chip works", sub: "From one transistor to a calculator",
    cont: "Continue", start: "Start watching", rewatch: "Watch again", left: s => `${s} left`, min: m => `${m} min`,
    doneMeta: "You have watched everything released", watch: "Watch", newPart: "New part", newShort: "New",
    binLink: "Binary counter", counter: "Binary counter", full: "Full screen", reset: "Reset", plus: "Add one", bits: "Bits",
    bit: (v, on) => `Bit ${v}: ${on ? 1 : 0}`, zeros: "all zeros",
    map: "Course map", of: (a, b) => `${a} of ${b}`,
    sMeta: (n, p) => `Episode ${n} · ${p} ${p === 1 ? "part" : "parts"}`, parts: p => `${p} ${p === 1 ? "part" : "parts"}`,
    q: s => `Starts with: “${s}”`, nextParts: l => `Next: ${l}`, later: "Later in the course",
    tryRow: s => `Try it: ${s}`, appsH: "Try it yourself", appsSub: "Small tools for the episodes. One tap to open.",
    appsNext: l => `More arrive with episodes ${l}.`, and: "and", forEp: n => `For episode ${n}`,
    partOf: (k, n) => `Part ${k} of ${n}`, seen: "watched",
    coverLabel: (k, t, s) => `${k}. ${t}${s ? ". Watched" : ""}`,
    endTitle: "You have watched everything released.", endText: "A new part comes out every day.", toCourse: "Back to the course",
    footer: "A new part every day.", privacy: "Privacy", resetProgress: "Reset progress",
    siteSoon: "Coming soon to the site", loadErr: "Could not load the video", watchOn: "Watch on",
    alsoIG: "Instagram", share: "Share", cancel: "Cancel", nextIn: s => `Next part in ${s}`,
    close: "Close", sound: "Sound", prev: "Previous", next: "Next", player: "Player",
    fail: "Could not load the list of parts.", reload: "Reload the page", here: "you are here",
    shPrev: "Scroll back", shNext: "Scroll on",
    soon: "soon", soonLabel: (k, t) => `${k}. ${t ? `${t}${/[?!.…]$/.test(t) ? "" : "."} ` : ""}Coming soon, not available yet`,
    title: "Circuitarium — how a chip works",
    chips: "Chips", topicsNav: "Topics", newAny: "New", newAnyShort: "New:", eps: n => `${n} ${n === 1 ? "episode" : "episodes"}`,
    whole: "Full episode", fullNum: n => `Full episode ${n}`, fullPn: n => `full episode ${n}`,
    nextFull: (n, s) => `Next: full episode ${n} in ${s}`, nextNum: (k, s) => `Next: ${k} in ${s}`,
    topicEnd: "That is all for now.", topicEndText: "New videos will appear here.",
  },
};

/* ── storage / state ─────────────────────────────────── */
const store = {
  ok: (() => { try { localStorage.setItem("cx-t", "1"); localStorage.removeItem("cx-t"); return true; } catch (e) { return false; } })(),
  get(k, d) { if (!this.ok) return d; try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { if (this.ok) try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};
const qs = new URLSearchParams(location.search);
let lang = qs.get("lang") || (store.ok && localStorage.getItem("cx-lang")) || ((navigator.language || "").startsWith("ru") ? "ru" : "en");
if (!T[lang]) lang = "ru";
let DATA = null, APPS = { apps: [], next: [] }, LIST = [], FUT = [];
/* besides the parts (LIST): whole series (FULL), the evening order "whole series, or its parts while there is no whole one" (MIX), videos of the topics (TOP) */
let TOPICS = [], FULL = [], MIX = [], TOP = [];
let P = store.get("cx-progress", {});
const key = (id, L = lang) => `${id}:${L}`;
const seen = id => !!(P[key(id, "ru")]?.done || P[key(id, "en")]?.done);
const saveP = () => store.set("cx-progress", P);
/* progress of a part in any language: the current one first, then the other (a live RU->EN switch must keep "1:02 left") */
const prog = id => P[key(id)] || P[key(id, lang === "ru" ? "en" : "ru")];
const fmt = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

function seedState(s) {
  const at = new Date().toISOString().slice(0, 10);
  const ids = []; DATA.episodes.forEach(e => e.published.forEach(p => ids.push(p.id)));
  P = {};
  if (s === "returning") {          // series 0-1 watched, 2.1-2.2 watched, 2.3 at 40 %, new = 4.3 (8 of 20)
    ids.slice(0, 8).forEach(id => { P[key(id)] = { t: 140, d: 144, done: true, n: 1, at }; });
    P[key(ids[8])] = { t: 41, d: 103, done: false, n: 1, at }; P.last = key(ids[8]);
  } else if (s === "done") {
    ids.forEach(id => { P[key(id)] = { t: 144, d: 144, done: true, n: 1, at }; }); P.last = key(ids[ids.length - 1]);
  }
  saveP();
}
function buildList() {
  LIST = [];
  DATA.episodes.forEach(e => e.published.forEach(p => {
    const v = p[lang]; if (!v || !v.title) return;
    LIST.push({ id: p.id, e, p, v, num: `${e.n}.${p.k}`, cover: "/" + v.cover.replace(/^\//, ""), title: plain(v.title), sc: SC[e.n] });
  }));
  buildMore();
}
/* whole series (episodes.json: "full") and topics (data/topics.json); a missing language block = not shown in this language */
function buildMore() {
  const t = T[lang], cv = v => "/" + v.cover.replace(/^\//, "");
  FULL = DATA.episodes.filter(e => e.full && e.full[lang]).map(e => ({ id: `s${DATA.season.n}e${e.n}full`, full: true, e, v: e.full[lang],
    num: t.fullNum(e.n), pn: t.fullPn(e.n), cover: cv(e.full[lang]), title: e.name[lang], sc: SC[e.n] }));
  MIX = DATA.episodes.flatMap(e => { const f = FULL.find(x => x.e === e); return f ? [f] : LIST.filter(x => x.e === e); });
  TOP = TOPICS.flatMap(tp => tp.items.filter(it => it[lang] && it[lang].title).map(it => {
    const set = (tp.groups || {})[it.group] || tp;
    return { id: it.id, tp, it, set, v: it[lang], num: it.n ? `${set.label[lang]} ${it.n}` : tp.name[lang], cover: cv(it[lang]), title: plain(it[lang].title), sc: tp.accent || "#f5f5f7", art: it.art };
  }));
}
const listOf = id => LIST.some(x => x.id === id) || id === "end" ? LIST : FULL.some(x => x.id === id) ? MIX : TOP.filter(x => x.tp === (TOP.find(y => y.id === id) || {}).tp);
const findX = id => LIST.find(x => x.id === id) || FULL.find(x => x.id === id) || TOP.find(x => x.id === id);
/* a whole series counts as watched when it was watched itself or all its parts were */
const seenX = x => seen(x.id) || !!x.full && x.e.published.length >= x.e.parts && x.e.published.every(p => seen(p.id));
const mins = x => T[lang].min(Math.round(x.v.min));
/* small pictures show one band of the cover; topic covers are laid out differently, so they say which band (art, % from the top) */
const artAt = (im, x) => { im.style.transform = x.art == null ? "" : `translate(-50%, -${+x.art}%)`; };

/* coming-soon placeholders (data/future.json): cover only, never a video. A real entry in episodes.json for the
   same part and language always wins, so site_sync publishing a part replaces its placeholder with no edit here. */
function futFor(e) {
  return FUT.filter(f => f.e === e.n && f[lang] && f[lang].cover && !e.published.some(p => p.k === f.k && p[lang] && p[lang].title))
    .map(f => ({ k: f.k, num: `${e.n}.${f.k}`, cover: "/" + f[lang].cover.replace(/^\//, ""), title: plain(f[lang].title || "") }));
}

/* ── watch target ────────────────────────────────────── */
let WT = null;
function watchTarget() {
  const t = T[lang]; if (!LIST.length) return null;
  const nSeen = LIST.filter(x => seen(x.id)).length;
  const lastId = (P.last || "").split(":")[0], lastF = FULL.find(x => x.id === lastId);
  const last = LIST.find(x => x.id === lastId);
  const newest = LIST[LIST.length - 1];
  const fresh = LIST.concat(FULL, TOP).reduce((a, b) => b.v.date >= a.v.date ? b : a);     /* the latest of everything */
  const nwFor = x => fresh.id !== x.id && !seenX(fresh) ? fresh : null;
  const tpx = TOP.find(x => x.id === (P.top || "").split(":")[0]);                          /* a topic video left in the middle */
  if (tpx && !seen(tpx.id)) return target(tpx);
  if (nSeen === LIST.length) return { mode: "done", x: newest, meta: t.doneMeta, btn: t.rewatch, pn: newest.num, nw: nwFor(newest), ratio: 0 };
  if (!nSeen && !last && !lastF) return { mode: "new", x: LIST[0], meta: t.min(2), btn: t.start, pn: "", nw: null, ratio: 0 };
  return target(lastF && MIX.slice(MIX.indexOf(lastF)).find(y => !seenX(y)) || (last && !seen(last.id) ? last : LIST.find(y => !seen(y.id))));
  function target(x) {
    const pr = prog(x.id);
    return { mode: "ret", x, meta: pr && pr.t ? t.left(fmt(pr.d - pr.t)) : x.full ? mins(x) : t.cont, btn: t.cont, pn: x.pn || x.num, nw: nwFor(x), ratio: pr && pr.t ? pr.t / (pr.d || 1) : 0 };
  }
}
function renderWatch() {
  WT = watchTarget(); if (!WT) return;
  const t = T[lang];
  document.body.dataset.mode = WT.mode;
  $("#poster").style.setProperty("--sc", WT.x.sc);
  $("#dock").style.setProperty("--sc", WT.x.sc);
  $("#dock").style.setProperty("--r", (WT.ratio || 0).toFixed(3));
  $("#poster-img").src = WT.x.cover; artAt($("#poster-img"), WT.x);
  $("#poster-pn").textContent = WT.x.num;
  $("#poster-meta").textContent = WT.meta;
  $("#poster-title").textContent = WT.x.title;
  $("#poster-art").setAttribute("aria-label", `${t.watch} ${WT.x.num}. ${WT.x.title}`);
  $("#resume").hidden = !WT.ratio; if (WT.ratio) $("#resume-i").style.transform = `scaleX(${WT.ratio.toFixed(3)})`;
  $("#cta-label").textContent = WT.btn; $("#cta-pn").textContent = WT.pn;
  const nr = $("#newrow"), nl = $("#newlink");
  if (WT.nw) {
    nr.hidden = false; nr.dataset.id = WT.nw.id; nr.style.setProperty("--sc", WT.nw.sc); artAt($("#nr-img"), WT.nw);
    const part = LIST.includes(WT.nw); $(".nr-k", nr).textContent = part ? t.newPart : t.newAny; $("[data-t]", nl).textContent = part ? t.newShort : WT.x.p ? t.newAnyShort : t.newAny;
    $("#nr-img").src = WT.nw.cover; $("#nr-pn").textContent = WT.nw.tp && !WT.nw.it.n ? "" : WT.nw.num; $("#nr-title").textContent = WT.nw.title;
    nl.hidden = false; nl.dataset.id = WT.nw.id; $("#nl-pn").textContent = WT.x.p ? WT.nw.num : "";
    nl.setAttribute("aria-label", `${part ? t.newPart : t.newAnyShort} ${WT.nw.num}. ${WT.nw.title}`);
  } else {
    /* a first visit: the same small link offers the whole first series */
    const fw = WT.mode === "new" && FULL.find(f => f.e === WT.x.e);
    nr.hidden = true; nl.hidden = !fw;
    if (fw) { nl.dataset.id = fw.id; $("[data-t]", nl).textContent = t.whole; $("#nl-pn").textContent = ""; nl.setAttribute("aria-label", `${fw.num}. ${fw.title}`); }
  }
  $("#dock-img").src = WT.x.cover; $("#dock-pn").textContent = WT.x.num; $("#dock-label").textContent = WT.mode === "ret" ? t.cont : WT.btn;
  $("#dock-left").textContent = WT.mode === "done" ? "" : WT.meta;
  $("#dock-info").setAttribute("aria-label", `${t.watch} ${WT.x.num}. ${WT.x.title}`);
}

/* ── course map row ──────────────────────────────────── */
function ticksHTML(e, cls = "tk") {
  let h = "";
  for (let k = 1; k <= e.parts; k++) {
    const p = e.published.find(q => q.k === k);
    h += `<i class="${p && seen(p.id) ? "w" : p ? "o" : ""}"></i>`;
  }
  return `<span class="${cls}" aria-hidden="true">${h}</span>`;
}
function barHTML(e) {
  const w = e.published.filter(p => seen(p.id)).length, o = e.published.length - w, u = e.parts - e.published.length;
  return `<span class="tk" aria-hidden="true">${w ? `<i class="w" style="flex:${w}"></i>` : ""}${o ? `<i class="o" style="flex:${o}"></i>` : ""}${u ? `<i style="flex:${u}"></i>` : ""}</span>`;
}
function renderMap() {
  const t = T[lang];
  const nSeen = LIST.filter(x => seen(x.id)).length;
  $("#map-count").textContent = WT && WT.mode === "new" ? "" : t.of(nSeen, LIST.length);
  $("#map").innerHTML = DATA.episodes.map(e => {
    const out = e.published.length > 0;
    const cur = WT && WT.x.e === e && WT.mode !== "done";
    const here = cur ? `<span class="here" aria-hidden="true"><i></i>${t.here}</span>` : "";
    return `<li><a href="#s${e.n}" class="mc${out ? "" : " locked"}${cur ? " cur" : ""}" style="--sc:${SC[e.n]};--lt:${LT[e.n] || SC[e.n]}" aria-label="${esc(t.sMeta(e.n, e.parts))}: ${esc(e.name[lang])}${cur ? ` (${t.here})` : ""}">
      ${here}<span class="mn">${e.n}</span>${barHTML(e)}<span class="mname">${esc(e.name[lang])}</span></a></li>`;
  }).join("");
}

/* ── series blocks ───────────────────────────────────── */
function cardHTML(x) {
  const t = T[lang], s = seen(x.id), isCur = WT && WT.mode === "ret" && WT.x.id === x.id;
  const pr = prog(x.id);
  const bar = isCur && pr && pr.t ? `<span class="cbar"><i style="transform:scaleX(${(pr.t / pr.d).toFixed(3)})"></i></span>` : "";
  return `<li><a class="card" href="?v=${x.id}" data-id="${x.id}" aria-label="${esc(t.coverLabel(x.num, x.title, s))}">
    <span class="cpic"><img src="${x.cover}" alt="" width="540" height="960" loading="lazy" decoding="async">${bar}</span>
    <span class="cmeta"><span class="pn">${esc(x.num)}</span>${s ? `<span class="ck">${icon("i-check")}</span>` : ""}${isCur ? `<span class="cnow">${esc(WT.meta)}</span>` : ""}</span></a></li>`;
}
/* minutes, or what is left, or a tick with "watched" */
function stateHTML(x) {
  const t = T[lang], pr = prog(x.id);
  return seenX(x) ? `<span class="done"><span class="ck">${icon("i-check")}</span>${t.seen}</span>` : pr && pr.t ? esc(t.left(fmt(pr.d - pr.t))) : mins(x);
}
/* the whole series: one line under the question, same height as a finger */
function fullRow(x) {
  return `<a class="fullrow" href="?v=${x.id}" data-id="${x.id}"><span class="fr-p">${icon("i-play")}</span><span class="fr-t">${T[lang].whole}<span class="fr-m"> · ${stateHTML(x)}</span></span>${icon("i-chev")}</a>`;
}
/* one video of a topic: a wide row */
function wideRow(x) {
  return `<li><a class="wrow" href="?v=${x.id}" data-id="${x.id}"><span class="wr-th"><img src="${x.cover}" alt="" width="540" height="960" loading="lazy" decoding="async" style="transform:translate(-50%, -${+(x.art ?? 38)}%)"></span>
    <span class="wr-tx">${x.it.n ? `<span class="pn">${esc(x.num)}</span>` : ""}<span class="wr-t">${esc(x.title)}</span><span class="wr-m">${stateHTML(x)}</span></span>${icon("i-chev")}</a></li>`;
}
/* topics beside the course. One rule for all: a single video = a row, two and more numbered ones = a shelf; nothing released = no topic at all */
function renderTopics() {
  const t = T[lang], on = TOPICS.filter(tp => TOP.some(x => x.tp === tp));
  $("#topics").innerHTML = on.map(tp => {
    const items = TOP.filter(x => x.tp === tp), sets = [...new Set(items.filter(x => x.it.n).map(x => x.set))].map(set => ({ set, xs: items.filter(x => x.it.n && x.set === set) }));
    const rows = items.filter(x => !x.it.n).concat(...sets.filter(s => s.xs.length === 1).map(s => s.xs));
    const shelves = sets.filter(s => s.xs.length > 1);
    return `<section class="series wrap topic${tp.mark ? "" : " bare"}" id="${esc(tp.id)}" style="--sc:${esc(tp.accent || "#f5f5f7")}" aria-labelledby="th-${esc(tp.id)}">
      <div class="s-side"><div class="s-head">${tp.mark ? `<span class="s-num" aria-hidden="true">${esc(tp.mark[lang])}</span>` : ""}
        <div class="s-id">${tp.mark ? `<p class="s-meta kick">${t.eps(items.length)}</p>` : ""}<h2 class="s-name" id="th-${esc(tp.id)}">${esc(tp.name[lang])}</h2></div></div>
        ${tp.sub ? `<p class="s-q">${esc(tp.sub[lang])}</p>` : ""}</div>
      <div class="s-body">${rows.length ? `<ol class="wrows">${rows.map(wideRow).join("")}</ol>` : ""}
      ${shelves.map(s => `${s.set !== tp ? `<h3 class="t-sub">${esc(s.set.name[lang])}</h3>` : ""}<div class="s-main"><ol class="shelf">${s.xs.map(cardHTML).join("")}</ol>
        <div class="sh-nav" hidden><button type="button" class="sh-b" data-sh="-1" aria-label="${t.shPrev}">${icon("i-chev")}</button><button type="button" class="sh-b" data-sh="1" aria-label="${t.shNext}">${icon("i-chev")}</button></div></div>`).join("")}</div>
    </section>`;
  }).join("");
  const links = on.map(tp => `<a href="#${esc(tp.id)}">${esc(tp.name[lang])}</a>`).join("");
  $("#nav-topics").innerHTML = links;
  $("#topic-row").hidden = !on.length; $("#topic-row").setAttribute("aria-label", t.topicsNav);
  $("#topic-row").innerHTML = `<a href="#s0">${t.chips}</a>${links}`;
}
function miniKeys(cls = "mk") { return `<span class="${cls}" aria-hidden="true">${[3, 2, 1, 0].map(i => `<b data-bit="${i}">0</b>`).join("")}</span>`; }
/* small pictures of the tools, by "art" in apps.json: bits = the live counter keys, sum = 1 + 1 over 10, cols = 7 + 6 in columns, ring = one digit in a loop */
function appArt(art, cls) {
  const k = s => [...s].map(c => `<b${c === "1" ? ' class="on"' : ""}>${c}</b>`).join("");
  const p = { sum: `<i>${k("1")}<u>+</u>${k("1")}</i><i>${k("10")}</i>`, cols: `<s></s><i>${k("0111")}</i><i>${k("0110")}</i><hr><i>${k("1101")}</i>`, ring: k("1") }[art];
  return p ? `<span class="tpic tpic-${art}" aria-hidden="true">${p}</span>` : miniKeys(cls);
}
function renderSeries() {
  const t = T[lang];
  const live = APPS.apps.filter(a => a.status === "live");
  let html = "", later = "";
  DATA.episodes.forEach(e => {
    const items = LIST.filter(x => x.e === e), fut = futFor(e);
    if (!items.length && !fut.length) {
      later += `<li style="--sc:${SC[e.n]};--lt:${LT[e.n] || SC[e.n]}"><span class="ln" aria-hidden="true">${e.n}</span><span class="ltx"><span class="lname">${esc(e.name[lang])}</span><span class="lticks" aria-hidden="true">${"<i></i>".repeat(e.parts)}</span></span><span class="lparts">${t.parts(e.parts)}</span></li>`;
      return;
    }
    const nextNums = []; for (let k = e.published.length + 1; k <= e.parts; k++) if (!fut.some(f => f.k === k)) nextNums.push(`${e.n}.${k}`);
    const first = items.find(x => x.p.k === 1) || fut.find(f => f.k === 1 && f.title);
    const app = live.find(a => a.episode === e.n);
    const futCard = f => `<li><span class="card fut" role="link" aria-disabled="true" aria-label="${esc(t.soonLabel(f.num, f.title))}">
        <span class="cpic"><img src="${f.cover}" alt="" width="540" height="960" loading="lazy" decoding="async"><span class="soon" aria-hidden="true">${icon("i-lock")}${t.soon}</span></span>
        <span class="cmeta"><span class="pn">${f.num}</span></span></span></li>`;
    const whole = FULL.find(x => x.e === e);
    const cards = items.map(x => ({ k: x.p.k, h: cardHTML(x) })).concat(fut.map(f => ({ k: f.k, h: futCard(f) }))).sort((a, b) => a.k - b.k).map(c => c.h).join("");
    html += `<section class="series wrap${e.n % 2 ? " alt" : ""}${app ? " feat" : ""}" id="s${e.n}" style="--sc:${SC[e.n]}" aria-labelledby="sh${e.n}">
      <div class="s-side">
        <div class="s-head">
          <span class="s-num" aria-hidden="true">${e.n}</span>
          <div class="s-id"><p class="s-meta kick">${t.sMeta(e.n, e.parts)}</p><h2 class="s-name" id="sh${e.n}">${esc(e.name[lang])}</h2>${ticksHTML(e, "s-ticks")}</div>
        </div>
        ${first ? `<p class="s-q">${esc(t.q(first.title))}</p>` : ""}
        ${whole ? fullRow(whole) : ""}
        ${app ? `<a class="tryrow" href="${app.href}?lang=${lang}">${appArt(app.art)}<span>${esc(t.tryRow(app.title[lang].charAt(0).toLowerCase() + app.title[lang].slice(1)))}</span>${icon("i-arrow")}</a>` : ""}
      </div>
      <div class="s-main">
        <ol class="shelf">${cards}</ol>
        <div class="sh-nav" hidden><button type="button" class="sh-b" data-sh="-1" aria-label="${t.shPrev}">${icon("i-chev")}</button><button type="button" class="sh-b" data-sh="1" aria-label="${t.shNext}">${icon("i-chev")}</button></div>
        ${nextNums.length ? `<p class="s-next">${t.nextParts(nextNums.join(" · "))}</p>` : ""}
      </div>
    </section>`;
  });
  $("#series").innerHTML = html;
  renderTopics();
  requestAnimationFrame(shelfNav);
  $("#later-list").innerHTML = later;
  $("#later").hidden = !later;
  Counter.paintMini();
}

/* desktop shelves: arrows only where the row overflows, disabled at the ends */
function shelfNav() {
  $$("#series .s-main, #topics .s-main").forEach(m => {
    const sh = $(".shelf", m), nav = $(".sh-nav", m); if (!sh || !nav) return;
    const over = innerWidth >= 1024 && sh.scrollWidth > sh.clientWidth + 2;
    nav.hidden = !over; m.classList.toggle("over", over);
    if (!over) return;
    const [a, b] = $$(".sh-b", nav);
    a.disabled = sh.scrollLeft < 4; b.disabled = sh.scrollLeft > sh.scrollWidth - sh.clientWidth - 4;
    m.classList.toggle("at-end", b.disabled);
  });
}

/* ── apps ────────────────────────────────────────────── */
function renderApps() {
  const t = T[lang];
  const live = APPS.apps.filter(a => a.status === "live");
  $("#app-list").innerHTML = live.map((a, i) => `<div class="app">
    <a class="app-row" href="${a.href}?lang=${lang}" style="--sc:${SC[a.episode]}">
      <span class="glyph">${appArt(a.art, "gk")}</span>
      <span class="app-tx"><span class="app-t">${esc(a.title[lang])}</span><span class="app-b">${esc(a.blurb[lang])}</span>
      <span class="app-ep"><span class="dot"></span>${t.forEp(a.episode)}</span></span>
      ${icon("i-chev")}
    </a>
  </div>`).join("");
  const ns = APPS.next || [];
  const l = ns.length > 1 ? `${ns.slice(0, -1).join(", ")} ${t.and} ${ns[ns.length - 1]}` : String(ns[0] || "");
  $("#apps-next").textContent = ns.length ? t.appsNext(l) : "";
  Counter.paintMini();
}

function renderFoot() {
  const t = T[lang], ch = DATA.channels[lang] || {};
  if (lang === "ru") $("#also").innerHTML = ch.instagram ? `<a href="${ch.instagram}" rel="noopener">${t.alsoIG}</a>` : "";
  else $("#also").innerHTML = `Also on ${[ch.youtube && `<a href="${ch.youtube}" rel="noopener">YouTube</a>`, ch.instagram && `<a href="${ch.instagram}" rel="noopener">Instagram</a>`].filter(Boolean).join(" · ")}`;
}

function applyLang() {
  const t = T[lang];
  document.documentElement.lang = lang;
  $$("[data-t]").forEach(el => { const v = t[el.dataset.t]; if (typeof v === "string") el.textContent = v; });
  $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  $("#nav").setAttribute("aria-label", t.sections);
  $("#p-close").setAttribute("aria-label", t.close);
  $("#player").setAttribute("aria-label", t.player);
  document.title = t.title;
  if (DATA) $("#season").textContent = t.season(DATA.season.n, DATA.season.name[lang]);
}
function renderAll() { applyLang(); buildList(); renderWatch(); renderMap(); renderSeries(); renderApps(); renderFoot(); Counter.text(); syncMute(); }

/* ── binary counter: one value, many instances ───────── */
const Counter = (() => {
  let n = store.get("cx-bin", 11); if (!(n >= 0 && n < 16)) n = 11;
  const inst = new Map();   // name -> {root, keys[], carry}
  let timers = [];
  function html(name) {
    const t = T[lang];
    return `<div class="ctr ctr-${name}">
      <div class="ctr-head"><h2 class="ctr-title kick">${t.counter}</h2>
        <a class="ctr-full" href="/binary.html?lang=${lang}" aria-label="${t.full}"><span class="ctr-full-tx">${t.full}</span>${icon("i-out")}</a></div>
      <div class="ctr-body">
        <div class="ctr-pad">
          <div class="ctr-w" aria-hidden="true">${[8, 4, 2, 1].map(v => `<span>${v}</span>`).join("")}</div>
          <div class="ctr-keys" role="group" aria-label="${t.bits}">${[3, 2, 1, 0].map(i => `<button type="button" class="fk" data-bit="${i}" aria-pressed="false"><span class="d">0</span></button>`).join("")}<span class="carry" aria-hidden="true"></span></div>
          <div class="ctr-act"><button type="button" class="plus" aria-label="${t.plus}">+1</button><button type="button" class="rst">${t.reset}</button></div>
        </div>
        <div class="ctr-read"><output class="ctr-dec" aria-live="polite">${n}</output><span class="ctr-sum"></span></div>
      </div>
    </div>`;
  }
  function mount(el, name) {
    el.innerHTML = html(name);
    const root = el.firstElementChild;
    const keys = []; $$(".fk", root).forEach(b => { keys[+b.dataset.bit] = b; b.addEventListener("click", () => flip(+b.dataset.bit)); });
    $(".plus", root).addEventListener("click", () => step());
    $(".rst", root).addEventListener("click", () => set(0));
    inst.set(name, { root, keys, carry: $(".carry", root) });
    paintAll(false); text();
  }
  function setKey(b, v, anim) {
    b.classList.toggle("on", !!v); b.querySelector(".d").textContent = v ? "1" : "0";
    b.setAttribute("aria-pressed", String(!!v));
    if (anim && !reduced()) { b.classList.remove("flip"); void b.offsetWidth; b.classList.add("flip"); }
  }
  function paintAll(anim, only) {
    inst.forEach(o => { for (let i = 0; i < 4; i++) if (!only || only.includes(i)) setKey(o.keys[i], (n >> i) & 1, anim); });
    paintMini();
  }
  function paintMini() { $$(".mk b, .gk b").forEach(b => { const v = (n >> +b.dataset.bit) & 1; b.textContent = v; b.classList.toggle("on", !!v); }); }
  function text() {
    const t = T[lang]; const parts = []; for (let i = 3; i >= 0; i--) if ((n >> i) & 1) parts.push(1 << i);
    const sum = parts.length > 1 ? `${parts.join(" + ")} = ${n}` : parts.length ? `${parts[0]} = ${n}` : t.zeros;
    inst.forEach(o => {
      $(".ctr-dec", o.root).textContent = n; $(".ctr-sum", o.root).textContent = sum;
      o.keys.forEach((b, i) => b.setAttribute("aria-label", t.bit(1 << i, (n >> i) & 1)));
    });
  }
  function save() { store.set("cx-bin", n); }
  function snap() { timers.forEach(clearTimeout); timers = []; inst.forEach(o => { o.carry.style.opacity = 0; }); }
  function flip(i) { snap(); n ^= 1 << i; paintAll(true, [i]); text(); save(); }
  function set(v) { snap(); const ch = []; for (let i = 0; i < 4; i++) if (((n ^ v) >> i) & 1) ch.push(i); n = v; paintAll(true, ch); text(); save(); }
  function carryTo(o, i, instant) {
    const b = o.keys[i]; const x = b.offsetLeft + b.offsetWidth / 2 - 3;
    if (instant) { o.carry.style.transition = "none"; o.carry.style.transform = `translateX(${x}px)`; void o.carry.offsetWidth; o.carry.style.transition = ""; }
    else o.carry.style.transform = `translateX(${x}px)`;
  }
  function step() {
    snap();
    const from = n; n = (n + 1) % 16;
    const ch = []; for (let i = 0; i < 4; i++) if (((from ^ n) >> i) & 1) ch.push(i);
    text(); save(); paintMini();
    if (navigator.vibrate && !reduced()) try { navigator.vibrate(8); } catch (e) {}
    if (reduced() || ch.length < 2) { inst.forEach(o => ch.forEach(i => setKey(o.keys[i], (n >> i) & 1, true))); return; }
    inst.forEach(o => { carryTo(o, ch[0], true); o.carry.style.opacity = 1; });
    ch.forEach((i, k) => timers.push(setTimeout(() => {
      inst.forEach(o => { setKey(o.keys[i], (n >> i) & 1, true); carryTo(o, i); });
      if (k === ch.length - 1) timers.push(setTimeout(() => inst.forEach(o => { o.carry.style.opacity = 0; }), 180));
    }, k * 60)));
  }
  return { mount, text, paintMini, unmount: name => inst.delete(name), get value() { return n; } };
})();

/* ── player ──────────────────────────────────────────── */
const player = $("#player"), reel = $("#reel");
let PL = [];   /* what the open player goes through: LIST, MIX or the videos of one topic */
let cur = -1, media = null, sim = null, muted = false, lastFocus = null, toastTimer = 0, io = null, rate = 1;
function seriesItems(e) { return LIST.filter(x => x.e === e); }
function segHTML(x) {
  if (!x.p) return `<div class="segs" aria-hidden="true"><i class="c"><b></b></i></div>`;
  const its = seriesItems(x.e);
  return `<div class="segs" aria-hidden="true">${its.map(y => `<i class="${y.p.k < x.p.k ? "d" : y.p.k === x.p.k ? "c" : ""}"><b></b></i>`).join("")}</div>`;
}
function linksHTML(x) {
  const t = T[lang], a = [];
  if (lang === "en") {
    if (x.v.youtube) a.push(`<a href="https://www.youtube.com/shorts/${esc(x.v.youtube)}" rel="noopener">YouTube ${icon("i-out")}</a>`);
    if (x.v.instagram) a.push(`<a href="${esc(x.v.instagram)}" rel="noopener">Instagram ${icon("i-out")}</a>`);
  } else if (x.v.instagram) a.push(`<a href="${esc(x.v.instagram)}" rel="noopener">${t.alsoIG} ${icon("i-out")}</a>`);
  a.push(`<button type="button" data-share="${x.id}">${t.share}</button>`);
  return a.join(`<span class="sep" aria-hidden="true">·</span>`);
}
function slideHTML(x, i) {
  const t = T[lang];
  const big = x.p ? [x.num, x.e.name[lang], t.partOf(x.p.k, x.e.parts)] : x.full ? [x.e.n, x.e.name[lang], `${t.whole} · ${mins(x)}`] : [x.num, x.title, mins(x)];
  const mid = x.p ? `${t.partOf(x.p.k, x.e.parts)} · ${x.e.name[lang]}` : x.title;
  return `<section class="slide" data-i="${i}" aria-label="${esc(x.num)}" style="--sc:${x.sc}">
    <div class="stage">
      <div class="frame" data-i="${i}">
        <img src="${Math.abs(i - curWant) <= 1 ? x.cover : ""}" data-src="${x.cover}" alt="" width="540" height="960">
        <span class="glyph" aria-hidden="true">${icon("i-play")}</span>
        <span class="seek-hint l" aria-hidden="true">−10</span><span class="seek-hint r" aria-hidden="true">+10</span>
        <span class="rate-hint" aria-hidden="true">2×</span>
        <div class="seg-zone" data-zone="1">${segHTML(x)}</div>
      </div>
      <div class="info">
        <div class="i-nav"><button type="button" class="p-icon" data-go="-1" aria-label="${t.prev}">${icon("i-up")}</button><button type="button" class="p-icon" data-go="1" aria-label="${t.next}">${icon("i-down")}</button></div>
        <div class="i-big" aria-hidden="true"><span class="pn${x.tp ? " word" : ""}">${esc(big[0])}</span><span class="i-ep">${esc(big[1])}</span><span class="i-pt">${esc(big[2])}</span></div>
        <p class="i-line"><span class="pn">${x.num}</span><span class="i-mid">${esc(mid)}</span><span class="i-time">0:00 / 0:00</span></p>
        <div class="track" role="slider" tabindex="0" aria-label="${x.num}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="tr-line"><i></i></span><b></b></div>
        <p class="i-links">${linksHTML(x)}</p>
      </div>
    </div>
  </section>`;
}
function endHTML() {
  const t = T[lang], ch = DATA.channels[lang] || {}, tp = PL.length && PL[0].tp;
  return `<section class="slide end" data-i="${PL.length}"><div class="end-in">
    <span class="mark" aria-hidden="true"><i></i><b></b><i></i></span>
    <h2>${tp ? t.topicEnd : t.endTitle}</h2><p>${tp ? t.topicEndText : t.endText}</p>
    ${tp ? "" : `<div class="end-ctr" data-ctr-slot="end"></div>`}
    <p class="end-links"><button type="button" class="to-course">${t.toCourse}</button>${ch.instagram ? `<span class="sep" aria-hidden="true">·</span><a href="${ch.instagram}" rel="noopener">Instagram ${icon("i-out")}</a>` : ""}</p>
  </div></section>`;
}
let curWant = 0;
function openPlayer(id, push = true) {
  PL = listOf(id);
  const i = id === "end" ? PL.length : Math.max(0, PL.findIndex(x => x.id === id));
  lastFocus = document.activeElement; curWant = i;
  reel.innerHTML = PL.map(slideHTML).join("") + endHTML();
  const slot = $("[data-ctr-slot=end]", reel); if (slot) Counter.mount(slot, "end");
  player.hidden = false; layoutPlayer();
  player.classList.remove("enter"); void player.offsetWidth; if (!reduced()) player.classList.add("enter");
  document.documentElement.classList.add("lock");
  dockShow(false);
  reel.scrollTop = i * reel.clientHeight;
  const vid = i >= PL.length ? "end" : PL[i].id;
  const u = new URL(location.href); u.searchParams.set("v", vid);
  if (push) history.pushState({ v: vid }, "", u); else history.replaceState({ v: vid }, "", u);
  cur = -1; activate(i);
  io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && en.intersectionRatio > .6) activate(+en.target.dataset.i); }), { root: reel, threshold: [.6] });
  $$(".slide", reel).forEach(s => io.observe(s));
  player.focus({ preventScroll: true });
}
function closePlayer(fromPop) {
  if (player.hidden) return;
  stopMedia(); hideToast(); io && io.disconnect();
  Counter.unmount("end");
  player.hidden = true; reel.innerHTML = ""; cur = -1;
  document.documentElement.classList.remove("lock");
  if (!fromPop) { if (history.state && history.state.v && history.length > 1 && openedByPush) history.back(); else { const u = new URL(location.href); u.searchParams.delete("v"); history.replaceState(null, "", u); } }
  renderWatch(); renderMap(); renderSeries();
  lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  onDock();
}
let openedByPush = false;
function layoutPlayer() {
  // meta block under the frame if there is room (9:16 + 150), otherwise overlaid on a scrim
  const w = innerWidth, h = innerHeight;
  player.classList.toggle("tight", w < 768 && h < w * 16 / 9 + 150);
}
let userAct = true;   /* false only for a page opened straight on ?v=: the video waits for a tap (no load without a human action) */
/* no video on the site for this part (not uploaded yet, or the file failed): cover + note + plain links to the part elsewhere */
function noteHTML(x, msg) {
  const a = [];
  if (lang === "en" && x.v.youtube) a.push(`<a href="https://www.youtube.com/shorts/${esc(x.v.youtube)}" rel="noopener">YouTube ${icon("i-out")}</a>`);
  if (x.v.instagram) a.push(`<a href="${esc(x.v.instagram)}" rel="noopener">Instagram ${icon("i-out")}</a>`);
  return `<p class="f-note-t">${esc(msg)}</p>${a.length ? `<p class="f-note-l">${T[lang].watchOn} ${a.join(`<span class="sep" aria-hidden="true">·</span>`)}</p>` : ""}`;
}
function showNote(f, x, msg) {
  let n = f.querySelector(".f-note");
  if (!n) { n = document.createElement("div"); n.className = "f-note"; f.appendChild(n); }
  n.innerHTML = noteHTML(x, msg); f.classList.add("novideo"); f.classList.remove("paused");
}
function stopMedia() {
  $$(".frame.novideo", reel).forEach(f => { f.classList.remove("novideo"); const n = f.querySelector(".f-note"); if (n) n.parentNode.removeChild(n); });
  if (media) { record(true); media.pause(); media.removeAttribute("src"); media.load(); media.remove(); media = null; }
  if (sim) { clearInterval(sim.timer); sim = null; }
  rate = 1;
}
const frameOf = i => reel.querySelector(`.frame[data-i="${i}"]`);
const slideOf = i => reel.querySelector(`.slide[data-i="${i}"]`);
function activate(i) {
  if (i === cur) return;
  stopMedia(); hideToast(); cur = i;
  const u = new URL(location.href);
  if (i >= PL.length) { u.searchParams.set("v", "end"); history.replaceState({ v: "end" }, "", u); return; }
  const x = PL[i], f = frameOf(i);
  [i - 1, i, i + 1].forEach(j => { const fr = frameOf(j); if (fr) { const im = fr.querySelector("img"); if (!im.getAttribute("src")) im.src = im.dataset.src; } });
  u.searchParams.set("v", x.id); history.replaceState({ v: x.id }, "", u);
  const pr = prog(x.id), t = T[lang];
  files = filesOf(x); fi = 0;
  const src = files.length ? files[0].src : "";
  f.classList.remove("paused");
  if (!src) { showNote(f, x, t.siteSoon); $(".i-time", slideOf(i)).textContent = ""; userAct = true; return; }
  /* created only here: on a tap on a card or a swipe inside the open player; neighbours keep just the cover */
  media = document.createElement("video");
  media.playsInline = true; media.setAttribute("playsinline", ""); media.preload = "none"; media.poster = x.cover; media.src = src; media.muted = muted;
  f.insertBefore(media, f.querySelector(".glyph"));
  const m = media;
  let first = true;
  m.addEventListener("loadedmetadata", () => {
    if (first) { first = false; if (pr && pr.t && !pr.done && pr.t < now()[1] - 3) seekAbs(pr.t); }
    else if (pendT) { m.currentTime = pendT; }
    m.playbackRate = rate;
    pendT = 0; paint();
  });
  m.addEventListener("timeupdate", () => { paint(); if (Math.floor(m.currentTime) % 5 === 0) record(); });
  m.addEventListener("ended", () => { if (fi < files.length - 1) { loadFile(fi + 1, 0, true); return; } record(true, true); autoNext(); });
  m.addEventListener("pause", () => record());
  m.addEventListener("error", () => {   /* once, no retry loop */
    if (media !== m) return;
    m.removeAttribute("src"); if (m.parentNode) m.parentNode.removeChild(m); media = null; showNote(f, x, t.loadErr);
  });
  if (!reduced() && userAct) m.play().catch(() => { if (media !== m) return; m.muted = true; muted = true; syncMute(); m.play().catch(() => f.classList.add("paused")); });
  else f.classList.add("paused");
  userAct = true;
}
/* a video is one file or a list of pieces cut at part borders and played in a row as one (a file on GitHub is limited to 100 MB);
   pieces: "video": ["a.mp4", "b.mp4"] with "secs": [612.4, 230.1], the length of every piece */
let files = [], fi = 0, pendT = 0;
function filesOf(x) {
  const v = x && x.v && x.v.video, a = (Array.isArray(v) ? v : [v]).filter(Boolean).map(u => vsrc({ v: { video: u } }));
  const secs = a.length > 1 && Array.isArray(x.v.secs) && x.v.secs.length === a.length ? x.v.secs : [];
  let at = 0; return a.map((src, i) => { const o = { src, at, sec: +secs[i] || 0 }; at += o.sec; return o; });
}
const totalSec = () => files.length > 1 ? files.reduce((s, f) => s + f.sec, 0) : 0;
function loadFile(i, t, play) {
  fi = i; pendT = t; media.src = files[i].src;
  if (play) media.play().catch(() => { const f = frameOf(cur); f && f.classList.add("paused"); });
}
function seekAbs(t) {
  let i = fi; if (totalSec()) { i = files.length - 1; while (i > 0 && t < files[i].at) i--; }
  if (i === fi) media.currentTime = Math.max(0, t - files[i].at); else loadFile(i, Math.max(0, t - files[i].at), !media.paused);
}
function now() { if (media) return [(files[fi] ? files[fi].at : 0) + (media.currentTime || pendT || 0), totalSec() || media.duration || SIM_D]; if (sim) return [sim.t / SIM * sim.d, sim.d]; return [0, 1]; }
function paint() {
  const s = slideOf(cur); if (!s) return;
  const [t, d] = now(); const r = Math.max(0, Math.min(1, t / (d || 1)));
  const tr = $(".track", s); if (!tr) return;   /* the last slide has no track */
  tr.style.setProperty("--r", r); tr.setAttribute("aria-valuenow", Math.round(r * 100));
  $(".i-time", s).textContent = `${fmt(t)} / ${fmt(d)}`;
  const seg = $(".segs i.c b", s); if (seg) seg.style.transform = `scaleX(${r.toFixed(4)})`;
}
function record(force, ended) {
  const x = PL[cur]; if (!x || (!media && !sim)) return;
  const [t, d] = now();
  const k = key(x.id), o = P[k] || { ...(prog(x.id) || { t: 0, d, done: false, n: 0 }) };
  o.t = Math.round(t); o.d = Math.round(d); o.at = new Date().toISOString().slice(0, 10);
  if (ended || t / d >= .9) { if (!o.done) o.n = (o.n || 0) + 1; o.done = true; }
  P[k] = o;
  if (x.tp) { if (o.done) delete P.top; else if (o.t >= 3) P.top = k; }
  else { P.last = k; delete P.top; if (x.full) markParts(x, t, o.done); }
  saveP();
}
/* the whole series marks its parts: all of them at the end, and on the way those whose end is already behind ("marks" = start second of every part) */
function markParts(x, t, all) {
  const m = x.v.marks || [];
  x.e.published.forEach(p => { if (!seen(p.id) && (all || m[p.k] && t >= m[p.k])) P[key(p.id)] = { t: 0, d: 0, done: true, n: 1, at: new Date().toISOString().slice(0, 10) }; });
}
function togglePlay() {
  const f = frameOf(cur); if (!f) return;
  if (muted && media && unmuteOnTap) { unmuteOnTap = false; muted = false; media.muted = false; syncMute(); if (!media.paused) return; }
  if (media) { if (media.paused) { media.play().catch(() => {}); f.classList.remove("paused"); } else { media.pause(); f.classList.add("paused"); } }
  else if (sim) { sim.playing = !sim.playing; f.classList.toggle("paused", !sim.playing); if (!sim.playing) record(); }
}
let unmuteOnTap = true;
function seekRel(s) {
  if (media) { const [t, d] = now(); seekAbs(Math.max(0, Math.min(d || 0, t + s))); }
  else if (sim) sim.t = Math.max(0, Math.min(SIM, sim.t + s * SIM / sim.d));
  paint();
}
function seekTo(r) { if (media && media.duration) seekAbs(r * now()[1]); else if (sim) sim.t = r * SIM; paint(); }
function go(d) {
  const j = Math.max(0, Math.min(PL.length, cur + d));
  reel.scrollTo({ top: j * reel.clientHeight, behavior: reduced() ? "auto" : "smooth" });
}
function autoNext() {
  if (reduced() || cur >= PL.length) return;
  let s = 3; const t = T[lang], nx = PL[cur + 1];
  if (PL !== LIST && !nx) { go(1); return; }
  const say = () => PL === LIST ? t.nextIn(s) : nx.full ? t.nextFull(nx.e.n, s) : t.nextNum(nx.num, s);
  $("#p-toast").hidden = false; $("#p-toast-text").textContent = say();
  toastTimer = setInterval(() => { s--; if (s <= 0) { hideToast(); go(1); } else $("#p-toast-text").textContent = say(); }, 1000);
}
function hideToast() { clearInterval(toastTimer); $("#p-toast").hidden = true; }
function syncMute() {
  $("#p-mute").innerHTML = icon(muted ? "i-mute" : "i-sound");
  $("#p-mute").setAttribute("aria-label", `${T[lang].sound}: ${muted ? "off" : "on"}`);
}
function setRate(r) { rate = r; if (media) media.playbackRate = r; const f = frameOf(cur); f && f.classList.toggle("fast", r > 1); }
function hint(side) {
  const f = frameOf(cur); if (!f || reduced()) return;
  const h = $(`.seek-hint.${side}`, f); h.classList.remove("show"); void h.offsetWidth; h.classList.add("show");
}

$("#p-toast-cancel").addEventListener("click", hideToast);
$("#p-close").addEventListener("click", () => closePlayer(false));
$("#p-mute").addEventListener("click", () => { muted = !muted; unmuteOnTap = false; if (media) media.muted = muted; syncMute(); });

/* gestures on the frame: tap = pause, double-tap side = ±10 s, hold = 2×, tap in the segment zone = prev/next, pull down = close */
let pd = null, tapTimer = 0, lastTap = null;
reel.addEventListener("pointerdown", ev => {
  const tr = ev.target.closest(".track");
  if (tr) { dragging = tr; tr.setPointerCapture(ev.pointerId); drag(ev); return; }
  const f = ev.target.closest(".frame"); if (!f || ev.target.closest("a,button")) return;
  pd = { x: ev.clientX, y: ev.clientY, t: Date.now(), zone: !!ev.target.closest("[data-zone]"), held: false, f };
  pd.hold = setTimeout(() => { if (pd) { pd.held = true; setRate(2); } }, 380);
});
reel.addEventListener("pointermove", ev => {
  if (dragging) { drag(ev); return; }
  if (!pd) return;
  const dx = ev.clientX - pd.x, dy = ev.clientY - pd.y;
  if (Math.abs(dx) > 10 || Math.abs(dy) > 10) { clearTimeout(pd.hold); if (pd.held) setRate(1); }
  if (pd.zone && dy > 90) { pd = null; closePlayer(false); }
});
reel.addEventListener("pointerup", ev => {
  if (dragging) { dragging = null; return; }
  if (!pd) return;
  clearTimeout(pd.hold);
  const moved = Math.abs(ev.clientX - pd.x) > 10 || Math.abs(ev.clientY - pd.y) > 10;
  const wasHeld = pd.held; const zone = pd.zone; const f = pd.f; pd = null;
  if (wasHeld) { setRate(1); return; }
  if (moved) return;
  const r = f.getBoundingClientRect(); const third = (ev.clientX - r.left) / r.width;
  const side = third < 1 / 3 ? "l" : third > 2 / 3 ? "r" : "m";
  if (zone) { if (side === "l") go(-1); else if (side === "r") go(1); return; }
  const nowT = Date.now();
  if (lastTap && nowT - lastTap.t < 300 && side !== "m" && side === lastTap.side) {
    clearTimeout(tapTimer); lastTap = null; seekRel(side === "l" ? -10 : 10); hint(side); return;
  }
  lastTap = { t: nowT, side };
  clearTimeout(tapTimer); tapTimer = setTimeout(() => { lastTap = null; togglePlay(); }, side === "m" ? 0 : 260);
});
reel.addEventListener("pointercancel", () => { if (pd) { clearTimeout(pd.hold); if (pd.held) setRate(1); pd = null; } dragging = null; });
reel.addEventListener("click", ev => {
  const sh = ev.target.closest("[data-share]");
  if (sh) {
    const url = `${location.origin}${location.pathname}?v=${sh.dataset.share}&lang=${lang}`;
    if (navigator.share) navigator.share({ url, title: "Circuitarium" }).catch(() => {}); else navigator.clipboard && navigator.clipboard.writeText(url).catch(() => {});
    return;
  }
  const g = ev.target.closest("[data-go]"); if (g) { go(+g.dataset.go); return; }
  if (ev.target.closest(".to-course")) { closePlayer(false); setTimeout(() => $("#s0").scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }), 50); }
});
let dragging = null;
function drag(ev) { const r = $(".tr-line", dragging).getBoundingClientRect(); seekTo(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width))); }

document.addEventListener("keydown", ev => {
  if (player.hidden) return;
  const k = ev.key;
  if (k === "Escape") { ev.preventDefault(); closePlayer(false); }
  else if (k === "ArrowDown" || k === "j" || k === "J") { ev.preventDefault(); go(1); }
  else if (k === "ArrowUp" || k === "k" || k === "K") { ev.preventDefault(); go(-1); }
  else if (k === " " && !ev.target.closest("button,a")) { ev.preventDefault(); togglePlay(); }
  else if (k === "ArrowRight") { ev.preventDefault(); seekRel(5); }
  else if (k === "ArrowLeft") { ev.preventDefault(); seekRel(-5); }
  else if (k === "m" || k === "M") $("#p-mute").click();
  else if (k === "Tab") {
    const f = $$("button,a[href],[tabindex='0']", player).filter(e => e.offsetParent !== null && !e.closest("[hidden]"));
    if (!f.length) return;
    if (ev.shiftKey && document.activeElement === f[0]) { ev.preventDefault(); f[f.length - 1].focus(); }
    else if (!ev.shiftKey && document.activeElement === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); }
  }
});
addEventListener("popstate", () => {
  const v = new URLSearchParams(location.search).get("v");
  if (!v && !player.hidden) closePlayer(true);
  else if (v && player.hidden && (v === "end" || findX(v))) { openedByPush = false; openPlayer(v, false); }
});
addEventListener("pagehide", () => record());
addEventListener("resize", () => { if (!player.hidden) { layoutPlayer(); reel.scrollTop = cur * reel.clientHeight; } });

/* ── home interactions ───────────────────────────────── */
function open(id) { openedByPush = true; openPlayer(id, true); }
$("#cta").addEventListener("click", () => WT && open(WT.x.id));
$("#poster-art").addEventListener("click", () => WT && open(WT.x.id));
$("#dock-info").addEventListener("click", () => WT && open(WT.x.id));
$("#dock-go").addEventListener("click", () => WT && open(WT.x.id));
[$("#series"), $("#topics")].forEach(box => {
box.addEventListener("click", ev => { const b = ev.target.closest(".sh-b"); if (!b) return;
  const sh = $(".shelf", b.closest(".s-main")); sh.scrollBy({ left: +b.dataset.sh * (sh.clientWidth - 120), behavior: reduced() ? "auto" : "smooth" }); });
box.addEventListener("scroll", ev => { if (ev.target.classList && ev.target.classList.contains("shelf")) shelfNav(); }, true);
box.addEventListener("click", ev => { const c = ev.target.closest(".card, .fullrow, .wrow"); if (c && c.dataset.id) { ev.preventDefault(); open(c.dataset.id); } });
});
addEventListener("resize", () => shelfNav());
$("#reload").addEventListener("click", () => location.reload());
$("#newrow").addEventListener("click", ev => { ev.preventDefault(); open(ev.currentTarget.dataset.id); });
$("#newlink").addEventListener("click", ev => { ev.preventDefault(); open(ev.currentTarget.dataset.id); });
$$(".lang button").forEach(b => b.addEventListener("click", () => {
  if (b.dataset.lang === lang) return;
  const y = scrollY;
  lang = b.dataset.lang; if (store.ok) try { localStorage.setItem("cx-lang", lang); } catch (e) {}
  const u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(history.state, "", u);
  $("#bin-link").href = `/binary.html?lang=${lang}`;
  renderAll(); scrollTo(0, y);
}));
$("#reset-progress").addEventListener("click", () => { P = {}; saveP(); renderWatch(); renderMap(); renderSeries(); });

/* dock: after Continue leaves the screen, hidden over apps and footer */
const dock = $("#dock");
function dockShow(s) { dock.classList.toggle("show", s); dock.setAttribute("aria-hidden", String(!s)); $$("button", dock).forEach(b => { b.tabIndex = s ? 0 : -1; }); }
function onDock() {
  if (!player.hidden || !WT) return;
  const c = $("#cta").getBoundingClientRect(), a = $("#apps").getBoundingClientRect();
  dockShow(c.bottom < 0 && a.top > innerHeight - 40);
}
let dockRaf = 0;
const ioDock = new IntersectionObserver(() => { cancelAnimationFrame(dockRaf); dockRaf = requestAnimationFrame(onDock); }, { threshold: [0, .01, .5, 1] });

/* ── boot ────────────────────────────────────────────── */
async function boot() {
  $("#bin-link").href = `/binary.html?lang=${lang}`;
  applyLang(); syncMute();
  try {
    const [d, a, f, tp] = await Promise.all([
      fetch("/data/episodes.json").then(r => { if (!r.ok) throw 0; return r.json(); }),
      fetch("apps.json").then(r => r.ok ? r.json() : { apps: [] }).catch(() => ({ apps: [] })),
      fetch("/data/future.json").then(r => r.ok ? r.json() : { parts: [] }).catch(() => ({ parts: [] })),
      fetch("/data/topics.json").then(r => r.ok ? r.json() : { topics: [] }).catch(() => ({ topics: [] })),
    ]);
    FUT = Array.isArray(f && f.parts) ? f.parts : [];
    TOPICS = Array.isArray(tp && tp.topics) ? tp.topics : [];
    DATA = d; APPS = Array.isArray(a) ? { apps: a, next: [] } : a;
  } catch (e) {
    /* graceful: the page keeps its frame and the counter still works; the hero says what happened and offers a reload */
    document.body.dataset.mode = "fail";
    $("#poster-title").textContent = T[lang].fail; $("#reload").hidden = false;
    $("#map-sec").hidden = true; $("#later").hidden = true;
    document.body.classList.add("ready");
    return;
  }
  const st = qs.get("state");
  if (st === "new" || st === "returning" || st === "done") seedState(st);
  /* a link straight to a topic (#name) or a video (?v=id) that exists only in the other language opens in that language */
  const hash = location.hash.slice(1), htp = TOPICS.find(x => x.id === hash), other = lang === "ru" ? "en" : "ru";
  const v0 = qs.get("v"), aim = htp && !v0 ? htp.items : TOPICS.flatMap(x => x.items).concat(DATA.episodes.flatMap(e => e.published.concat({ ...e.full, id: `s${DATA.season.n}e${e.n}full` }))).filter(i => i.id === v0);
  if (aim.length && !qs.get("lang") && !aim.some(i => i[lang]) && aim.some(i => i[other])) { lang = other; $("#bin-link").href = `/binary.html?lang=${lang}`; }
  renderAll();
  if (htp && $("#" + CSS.escape(hash)) && !qs.get("v")) $("#" + CSS.escape(hash)).scrollIntoView();
  ioDock.observe($("#cta")); ioDock.observe($("#apps"));
  addEventListener("scroll", () => { cancelAnimationFrame(dockRaf); dockRaf = requestAnimationFrame(onDock); }, { passive: true });
  const v = qs.get("v");
  if (v && (v === "end" || findX(v))) { openedByPush = false; unmuteOnTap = false; muted = false; userAct = false; syncMute(); openPlayer(v, false); }
  document.body.classList.add("ready");
}
boot();
})();
