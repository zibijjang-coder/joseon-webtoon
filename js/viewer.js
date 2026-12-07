/* ===== viewer (회차별) ===== */
const EP = (() => {
  const n = parseInt(new URLSearchParams(location.search).get("ep") || "1", 10);
  const ep = WORK.episodes.find(e => e.no === n && e.state === "open");
  return ep ? ep.no : 1;
})();
const EPINFO = WORK.episodes.find(e => e.no === EP);
const PREV = WORK.episodes.find(e => e.no === EP - 1 && e.state === "open");
const NEXT = WORK.episodes.find(e => e.no === EP + 1);
const CUTS = (typeof EP_CUTS !== "undefined" && EP_CUTS[EP]) ? EP_CUTS[EP] : [];
const CACHE_V = 1;

const KEY = {
  like: "jw.like",
  rate: "jw.rate",
  comments: "jw.comments.ep" + EP,
  scroll: "jw.pos.ep" + EP,
  auto: "jw.auto"
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2400);
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function timeAgo(t) {
  const d = (Date.now() - t) / 1000;
  if (d < 60) return "방금 전";
  if (d < 3600) return Math.floor(d / 60) + "분 전";
  if (d < 86400) return Math.floor(d / 3600) + "시간 전";
  return Math.floor(d / 86400) + "일 전";
}

/* ---------- episode header ---------- */
document.title = `${EP}화 · ${EPINFO.title} — ${WORK.title}`;
$("#vtName").textContent = `${EP}화 · ${EPINFO.title}`;
$("#vepno").textContent = `EP. ${String(EP).padStart(2, "0")}`;
$("#vepTitle").textContent = EPINFO.title;
$("#vepMeta").textContent = `${EPINFO.date} · ${EPINFO.cuts}컷 · ${WORK.title} · 글·그림 ${WORK.author}`;
$("#vcText").placeholder = `${EP}화를 읽은 소감을 남겨 주세요 (최대 300자)`;

/* ---------- cuts ---------- */
(function renderCuts() {
  const box = $("#cuts");
  box.innerHTML = CUTS.map((c, i) => `
    <img src="img/ep${EP}/${c.f}?v=${CACHE_V}" width="${c.w}" height="${c.h}"
         alt="${EP}화 ${i + 1}번째 컷" ${i < 2 ? "" : 'loading="lazy"'} decoding="async">
  `).join("");
})();

/* ---------- end of episode / next ---------- */
(function renderEnd() {
  const h2 = $("#vendTitle"), p = $("#vendDesc"), acts = $("#vendActs");
  h2.textContent = `${EP}화가 끝났어요`;
  if (NEXT && NEXT.state === "open") {
    p.innerHTML = `다음 화 &lt;${NEXT.title}&gt;도 바로 볼 수 있어요.`;
    acts.innerHTML = `
      <button class="btn ghost" onclick="openRate()">★ 별점 주기</button>
      <button class="btn ghost" onclick="toggleLike()"><span id="likeIcon">🤍</span> <span id="likeLabel">좋아요</span></button>
      <a class="btn primary" href="viewer.html?ep=${NEXT.no}">${NEXT.no}화 이어 보기 →</a>`;
  } else if (NEXT) {
    p.innerHTML = `다음 화 &lt;${NEXT.title}&gt;는 ${NEXT.date} 공개 예정이에요.`;
    acts.innerHTML = `
      <button class="btn ghost" onclick="openRate()">★ 별점 주기</button>
      <button class="btn ghost" onclick="toggleLike()"><span id="likeIcon">🤍</span> <span id="likeLabel">좋아요</span></button>
      <button class="btn ghost" onclick="openTeaser(${NEXT.no})">${NEXT.no}화 예고 보기</button>`;
  } else {
    p.textContent = "마지막 화까지 읽으셨어요.";
    acts.innerHTML = `
      <button class="btn ghost" onclick="openRate()">★ 별점 주기</button>
      <button class="btn ghost" onclick="toggleLike()"><span id="likeIcon">🤍</span> <span id="likeLabel">좋아요</span></button>`;
  }
  syncLike();
})();

/* ---------- bottom nav ---------- */
(function renderNav() {
  const prevBtn = $("#navPrev"), nextBtn = $("#navNext");
  if (PREV) {
    prevBtn.outerHTML = `<a class="vnav" id="navPrev" href="viewer.html?ep=${PREV.no}">◀ ${PREV.no}화</a>`;
  } else {
    prevBtn.outerHTML = `<span class="vnav" id="navPrev" style="opacity:.45">◀ 첫 화</span>`;
  }
  if (NEXT && NEXT.state === "open") {
    nextBtn.outerHTML = `<a class="vnav" id="navNext" href="viewer.html?ep=${NEXT.no}">${NEXT.no}화 ▶</a>`;
  } else if (NEXT) {
    nextBtn.outerHTML = `<button class="vnav" id="navNext" onclick="openTeaser(${NEXT.no})">${NEXT.no}화 ▶</button>`;
  } else {
    nextBtn.outerHTML = `<span class="vnav" id="navNext" style="opacity:.45">마지막 화 ▶</span>`;
  }
})();

/* ---------- toolbars / tap ---------- */
let hintShown = false;
function toggleBars() {
  const hidden = document.body.classList.toggle("bars-hidden");
  if (hidden && !hintShown) {
    hintShown = true;
    const h = $("#tapHint");
    h.textContent = "화면을 다시 탭하면 메뉴가 나타납니다";
    h.classList.add("show");
    setTimeout(() => h.classList.remove("show"), 1900);
  }
}
$("#stage").addEventListener("click", e => {
  if (e.target.closest("a,button,textarea,input,.vc-form")) return;
  toggleBars();
});

/* ---------- scroll progress, top button, save position ---------- */
function onScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
  $("#progressBar").style.width = (p * 100).toFixed(2) + "%";
  $("#toTop").classList.toggle("show", window.scrollY > 900);
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("scroll", () => {
  clearTimeout(onScroll._t);
  onScroll._t = setTimeout(() => {
    try { localStorage.setItem(KEY.scroll, String(Math.round(window.scrollY))); } catch {}
  }, 400);
}, { passive: true });

function scrollTopSmooth() { window.scrollTo({ top: 0, behavior: "smooth" }); }
onScroll();

/* restore position */
try {
  const y = Number(localStorage.getItem(KEY.scroll) || 0);
  if (y > 300) setTimeout(() => window.scrollTo({ top: y }), 120);
} catch {}

/* ---------- auto scroll ---------- */
let autoRAF = null, autoSpeed = 1.15;
function toggleAuto() {
  const btn = $("#autoBtn");
  if (autoRAF) {
    cancelAnimationFrame(autoRAF); autoRAF = null;
    btn.classList.remove("active"); btn.textContent = "▶︎";
    localStorage.setItem(KEY.auto, "0");
    return;
  }
  btn.classList.add("active"); btn.textContent = "❙❙";
  localStorage.setItem(KEY.auto, "1");
  localStorage.removeItem(KEY.scroll);
  let acc = 0;
  const step = () => {
    acc += autoSpeed;
    const whole = Math.floor(acc);
    if (whole > 0) { window.scrollBy(0, whole); acc -= whole; }
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atEnd) { toggleAuto(); toast(`${EP}화 끝까지 읽었어요 ⚔️`); return; }
    autoRAF = requestAnimationFrame(step);
  };
  autoRAF = requestAnimationFrame(step);
}

/* ---------- like ---------- */
const LIKE_BASE = 3127 + (EP - 1) * 148;
function toggleLike() {
  const on = localStorage.getItem(KEY.like) === "1";
  localStorage.setItem(KEY.like, on ? "0" : "1");
  syncLike(!on);
}
function syncLike(justOn) {
  const on = localStorage.getItem(KEY.like) === "1";
  const icon = on ? "❤️" : "🤍";
  if ($("#likeIcon")) $("#likeIcon").textContent = icon;
  if ($("#likeIcon2")) $("#likeIcon2").textContent = icon;
  if ($("#likeLabel")) $("#likeLabel").textContent = on ? "좋아요 " + (LIKE_BASE + 1).toLocaleString() : "좋아요";
  if (justOn === true) toast("좋아요를 눌렀어요 ❤️");
  if (justOn === false) toast("좋아요를 취소했어요");
}

/* ---------- rating ---------- */
let ratePick = 0;
function openRate() {
  const saved = Number(localStorage.getItem(KEY.rate) || 0);
  ratePick = saved || 0;
  drawRate();
  $("#rateModal").classList.add("open");
}
function drawRate() {
  $("#rateRow").innerHTML = [1, 2, 3, 4, 5].map(i =>
    `<button class="${i <= ratePick ? "on" : ""}" onclick="pickRate(${i})">★</button>`).join("");
  $("#rateNow").textContent = ratePick ? `선택한 별점: ${ratePick * 2}.0 / 10` : "별을 눌러 주세요";
}
function pickRate(i) { ratePick = i; drawRate(); }
function saveRate() {
  if (!ratePick) { toast("별을 먼저 눌러 주세요"); return; }
  localStorage.setItem(KEY.rate, String(ratePick * 2));
  $("#rateModal").classList.remove("open");
  toast(`별점 ${ratePick * 2}점을 남겼어요 ⭐`);
}
function closeRate() { $("#rateModal").classList.remove("open"); }

/* ---------- teaser ---------- */
function openTeaser(no) {
  const ep = WORK.episodes.find(e => e.no === no);
  if (!ep) return;
  $("#tImg").src = ep.thumb;
  $("#tTitle").textContent = `${ep.no}화 · ${ep.title} (${ep.date} 공개 예정)`;
  $("#tDesc").textContent = ep.teaser || "";
  $("#teaserModal").classList.add("open");
}
function closeTeaser() { $("#teaserModal").classList.remove("open"); }

/* ---------- comments (local) ---------- */
function getComments() {
  try { return JSON.parse(localStorage.getItem(KEY.comments) || "[]"); } catch { return []; }
}
function saveComments(list) {
  try { localStorage.setItem(KEY.comments, JSON.stringify(list)); } catch {}
}
function addComment(fromSheet) {
  const nameEl = fromSheet ? $("#vcName2") : $("#vcName");
  const textEl = fromSheet ? $("#vcText2") : $("#vcText");
  const text = (textEl.value || "").trim();
  if (!text) { toast("댓글을 입력해 주세요"); textEl.focus(); return; }
  const list = getComments();
  list.unshift({
    id: Date.now(),
    name: (nameEl.value || "독자").trim() || "독자",
    text,
    t: Date.now(),
    like: 0
  });
  saveComments(list);
  textEl.value = "";
  const hintEl = fromSheet ? $("#vcHint2") : $("#vcHint");
  if (hintEl) hintEl.textContent = "0 / 300";
  if (fromSheet) $("#vcName2").value = nameEl.value;
  else $("#vcName").value = nameEl.value;
  renderComments();
  toast("댓글을 남겼어요 💬");
}
function likeComment(id) {
  const list = getComments();
  const c = list.find(x => x.id === id);
  if (!c) return;
  c.like = (c.like || 0) + 1;
  saveComments(list);
  renderComments();
}
function commentHTML(c, best) {
  return `<div class="vc-item">
    <div class="av">${escapeHtml((c.name || "독")[0])}</div>
    <div style="flex:1;min-width:0">
      <div class="n">${escapeHtml(c.name)}
        ${best ? '<span class="best">BEST</span>' : ""}</div>
      <div class="c">${escapeHtml(c.text)}</div>
      <div class="m"><span>${timeAgo(c.t)}</span>
        <button class="${c.like ? "on" : ""}" onclick="likeComment(${c.id})">♥ ${c.like || 0}</button>
      </div>
    </div>
  </div>`;
}
function renderComments() {
  const list = getComments();
  const bestId = list.length
    ? [...list].sort((a, b) => (b.like || 0) - (a.like || 0))[0].id
    : null;
  const html = list.length
    ? list.map(c => commentHTML(c, c.id === bestId && (c.like || 0) > 0)).join("")
    : `<div class="vc-empty">아직 댓글이 없어요. ${EP}화의 첫 댓글을 남겨 보세요!</div>`;
  $("#vcList").innerHTML = html;
  $("#vcCount").textContent = list.length;
  $("#sheetCount").textContent = list.length;
  $("#cmtBadge").textContent = list.length;
  $("#sheetList").innerHTML = html;
}

function openComments() {
  $("#cmtSheet").classList.add("open");
  $("#vcName2").value = $("#vcName").value || "독자";
  renderComments();
}
function closeComments() { $("#cmtSheet").classList.remove("open"); }

/* counters */
["vcText", "vcText2"].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener("input", () => {
    const hint = id === "vcText" ? $("#vcHint") : $("#vcHint2");
    hint.textContent = `${el.value.length} / 300`;
  });
});

/* modal esc */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeComments(); closeRate(); closeTeaser();
  }
});

/* init */
syncLike();
renderComments();
onScroll();
