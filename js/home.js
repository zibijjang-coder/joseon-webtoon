/* ---------- home ---------- */
const LS = {
  heart: "jw.heart",
  rating: "jw.rating"
};
const OPEN_EPS = WORK.episodes.filter(e => e.state === "open");
const LATEST = OPEN_EPS[OPEN_EPS.length - 1] || WORK.episodes[0];
LS.comments = "jw.comments.ep" + LATEST.no;

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

function render() {
  const s = document.getElementById("synopsis");
  s.innerHTML = WORK.synopsis.map((p, i) =>
    `<p style="${i ? "margin-top:12px" : ""}">${p}</p>`).join("");

  document.getElementById("tags").innerHTML =
    WORK.genre.map(g => `<span class="tagya">#${g}</span>`).join("");

  document.getElementById("picks").innerHTML = WORK.picks.map(p => `
    <div style="display:flex;gap:12px;padding:12px 0;border-top:1px solid #f3f3f3">
      <div style="width:42px;height:42px;border-radius:50%;flex:none;display:grid;place-items:center;
        background:#f1f7f3;color:#00a34b;font-weight:900;font-size:15px">${p.n.slice(0, 1)}</div>
      <div>
        <div style="font-weight:800;font-size:14px">${p.n}
          <span style="font-weight:600;font-size:12px;color:#8f8f8f">${p.t}</span></div>
        <div style="font-size:13px;color:#555;margin-top:2px">${p.d}</div>
      </div>
    </div>`).join("");

  document.getElementById("epCount").textContent =
    `(총 ${WORK.totalEpisodes}화 · ${LATEST.no}화 공개 · ${LATEST.cuts}컷)`;

  document.getElementById("eplist").innerHTML = WORK.episodes.map(ep => {
    const open = ep.state === "open";
    const badge = open
      ? `<span class="badge new">공개</span>`
      : `<span class="badge lock">🔒 예정</span>`;
    return `<div class="ep ${open ? "" : "locked"}" onclick="openEp(${ep.no})">
      <div class="no ${open ? "now" : ""}">${ep.no}</div>
      <img class="mini" src="${ep.thumb}" alt="">
      <div class="txt">
        <div class="t">${ep.no}화 · ${ep.title}</div>
        <div class="d">${open ? ep.date + " · " + ep.note : ep.note}</div>
      </div>
      ${badge}
    </div>`;
  }).join("");

  const cm = getComments();
  document.getElementById("cmtCount").textContent = cm.length ? `(${cm.length})` : "";
  document.getElementById("homeComments").innerHTML = cm.length
    ? cm.slice(0, 3).map(c => `
      <div class="cmt">
        <div class="av">${(c.name || "독")[0]}</div>
        <div class="body">
          <div class="n">${escapeHtml(c.name || "독자")}</div>
          <div class="c">${escapeHtml(c.text)}</div>
          <div class="m">${timeAgo(c.t)} · ♥ ${c.like || 0}</div>
        </div>
      </div>`).join("")
    : `<div style="color:#a2a2a2;font-size:13.5px">아직 댓글이 없어요. ${LATEST.no}화를 읽고 첫 댓글을 남겨 보세요!</div>`;

  // rating shown on the cover
  const r = localStorage.getItem(LS.rating);
  if (r) document.getElementById("ratingVal").textContent = Number(r).toFixed(1);
  syncHeart();

  // 최신 회차 기준 표기 갱신
  const cta = document.getElementById("mainCta");
  if (cta) { cta.textContent = `▶ ${LATEST.no}화 보기`; cta.href = "viewer.html?ep=" + LATEST.no; }
  const stage = LATEST.no >= 11 ? " · 2부 연재 중" : (LATEST.no >= 10 ? " · 1부 완결" : "");
  const chip = document.getElementById("heroChip");
  if (chip) chip.textContent = `${LATEST.no}화 ${LATEST.cuts}컷 공개${stage}`;
  const total = document.getElementById("totalEp");
  if (total) total.textContent = `총 ${WORK.totalEpisodes}화 · ${LATEST.no}화 공개(${LATEST.cuts}컷)${stage}`;
  const cmtLink = document.getElementById("cmtLink");
  if (cmtLink) {
    cmtLink.textContent = `${LATEST.no}화 댓글 쓰러 가기`;
    cmtLink.href = `viewer.html?ep=${LATEST.no}#comments`;
  }
}

function openEp(no) {
  const ep = WORK.episodes.find(e => e.no === no);
  if (ep.state === "open") { location.href = "viewer.html?ep=" + ep.no; return; }
  document.getElementById("mImg").src = ep.thumb;
  document.getElementById("mTitle").textContent = `${ep.no}화 · ${ep.title} (${ep.date} 공개 예정)`;
  document.getElementById("mDesc").textContent = ep.teaser +
    ` ${ep.no}화는 공개일에 이 페이지에서 가장 먼저 열립니다.`;
  document.getElementById("modal").classList.add("open");
}
function closeModal() { document.getElementById("modal").classList.remove("open"); }

function toggleHeart() {
  const on = localStorage.getItem(LS.heart) === "1";
  localStorage.setItem(LS.heart, on ? "0" : "1");
  syncHeart(!on);
}
function syncHeart(justOn) {
  const on = localStorage.getItem(LS.heart) === "1";
  const btn = document.getElementById("heartBtn");
  const label = document.getElementById("heartLabel");
  const num = document.getElementById("interestCount");
  btn.classList.toggle("on", on);
  label.textContent = on ? "관심 작품" : "관심";
  num.textContent = "관심 " + (WORK.interest + (on ? 1 : 0)).toLocaleString();
  if (justOn === true) toast("관심 작품에 담았어요 ❤️");
  if (justOn === false) toast("관심 작품에서 뺐어요");
}

function shareWork() {
  const url = location.href.split("?")[0];
  if (navigator.share) navigator.share({ title: WORK.title, url }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast("링크를 복사했어요 🔗"));
  else toast(url);
}

function getComments() {
  try { return JSON.parse(localStorage.getItem(LS.comments) || "[]"); } catch { return []; }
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

render();
