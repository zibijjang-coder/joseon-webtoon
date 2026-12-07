/* ===== viewer ===== */
const CUTS = [
  { f: "001.jpg", w: 900, h: 1200 },
  { f: "002.jpg", w: 900, h: 800 },
  { f: "003.jpg", w: 900, h: 980 },
  { f: "004.jpg", w: 900, h: 860 },
  { f: "005.jpg", w: 900, h: 720 },
  { f: "006.jpg", w: 900, h: 1080 },
  { f: "007.jpg", w: 900, h: 700 },
  { f: "008.jpg", w: 900, h: 780 },
  { f: "009.jpg", w: 900, h: 820 },
  { f: "010.jpg", w: 900, h: 880 },
  { f: "011.jpg", w: 900, h: 760 },
  { f: "012.jpg", w: 900, h: 940 },
  { f: "013.jpg", w: 900, h: 900 },
  { f: "014.jpg", w: 900, h: 820 },
  { f: "015.jpg", w: 900, h: 660 },
  { f: "016.jpg", w: 900, h: 760 },
  { f: "017.jpg", w: 900, h: 900 },
  { f: "018.jpg", w: 900, h: 780 },
  { f: "019.jpg", w: 900, h: 700 },
  { f: "020.jpg", w: 900, h: 1000 },
  { f: "021.jpg", w: 900, h: 1000 },
  { f: "022.jpg", w: 900, h: 760 },
  { f: "023.jpg", w: 900, h: 860 },
  { f: "024.jpg", w: 900, h: 700 },
  { f: "025.jpg", w: 900, h: 700 },
  { f: "026.jpg", w: 900, h: 940 },
  { f: "027.jpg", w: 900, h: 660 },
  { f: "028.jpg", w: 900, h: 640 },
  { f: "029.jpg", w: 900, h: 1040 },
  { f: "030.jpg", w: 900, h: 1080 },
  { f: "031.jpg", w: 900, h: 820 },
  { f: "032.jpg", w: 900, h: 700 },
  { f: "033.jpg", w: 900, h: 900 },
  { f: "034.jpg", w: 900, h: 760 },
  { f: "035.jpg", w: 900, h: 1080 },
  { f: "036.jpg", w: 900, h: 900 },
  { f: "037.jpg", w: 900, h: 1180 },
  { f: "038.jpg", w: 900, h: 880 },
  { f: "039.jpg", w: 900, h: 820 },
  { f: "040.jpg", w: 900, h: 860 },
  { f: "041.jpg", w: 900, h: 1040 },
  { f: "042.jpg", w: 900, h: 660 },
  { f: "043.jpg", w: 900, h: 860 },
  { f: "044.jpg", w: 900, h: 1040 },
  { f: "045.jpg", w: 900, h: 900 },
  { f: "046.jpg", w: 900, h: 760 },
  { f: "047.jpg", w: 900, h: 980 },
  { f: "048.jpg", w: 900, h: 1040 },
  { f: "049.jpg", w: 900, h: 760 },
  { f: "050.jpg", w: 900, h: 1180 }
];

const KEY = {
  like: "jw.like",
  rate: "jw.rate",
  comments: "jw.comments.ep1",
  scroll: "jw.pos.ep1",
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

/* ---------- cuts ---------- */
(function renderCuts() {
  const box = $("#cuts");
  box.innerHTML = CUTS.map((c, i) => `
    <img src="img/ep1/${c.f}?v=5" width="${c.w}" height="${c.h}"
         alt="1화 ${i + 1}번째 컷" ${i < 2 ? "" : 'loading="lazy"'} decoding="async">
  `).join("");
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
let lastY = 0;
function onScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
  $("#progressBar").style.width = (p * 100).toFixed(2) + "%";
  $("#toTop").classList.toggle("show", window.scrollY > 900);
  lastY = window.scrollY;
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
    if (atEnd) { toggleAuto(); toast("1화 끝까지 읽었어요 ⚔️"); return; }
    autoRAF = requestAnimationFrame(step);
  };
  autoRAF = requestAnimationFrame(step);
}

/* ---------- like ---------- */
const LIKE_BASE = 3127;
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
  $("#tDesc").textContent = ep.teaser;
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
function commentHTML(c, best, inSheet) {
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
    ? list.map(c => commentHTML(c, c.id === bestId && (c.like || 0) > 0, false)).join("")
    : `<div class="vc-empty">아직 댓글이 없어요. 1화의 첫 댓글을 남겨 보세요!</div>`;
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
