const $ = s => document.querySelector(s);
const M = MUSEUM;
const visited = new Set();

const ROOMS = [
  { id: "origin", no: "Salon I", title: "The Origin Story", sub: "Her şeyin başladığı yer." },
  { id: "crimes", no: "Salon II", title: "The Hall of Crimes", sub: "Yargılanması gereken olaylar arşivi." },
  { id: "lore", no: "Salon III", title: "The Lore Room", sub: "Bir karakterin gelişim süreci." },
  { id: "play", no: "Salon IV", title: "The Interactive Wing", sub: "Ziyaretçinin katılımı zorunludur." },
  { id: "final", no: "Salon V", title: "The Unfinished Exhibition", sub: "Henüz sergilenmemiş şeyler." }
];

/* ---------- yardımcılar ---------- */
function placeholder(text) {
  const d = document.createElement("div");
  d.className = "ph";
  d.textContent = "Fotoğraf yeri: " + text;
  return d;
}
window.ph = placeholder;
function picHTML(src, alt) {
  if (!src) return `<div class="ph">Fotoğraf yeri: ${alt}</div>`;
  return `<img src="${src}" alt="${alt}" loading="lazy" onerror="this.replaceWith(ph(this.alt))">`;
}
function show(id) {
  ["intro", "map", "room"].forEach(s => $("#" + s).classList.toggle("hidden", s !== id));
  window.scrollTo(0, 0);
}

/* ---------- giriş ---------- */
$("#museumTitle").textContent = `THE ${M.name.toUpperCase()} MUSEUM`;
document.title = `The ${M.name} Museum`;
$("#enter").addEventListener("click", () => {
  const intro = $("#intro");
  intro.classList.add("closing");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    intro.classList.remove("closing");
    intro.classList.add("open");
  }));
  $(".ticket").style.transition = "opacity .5s";
  $(".ticket").style.opacity = "0";
  setTimeout(() => { buildMap(); show("map"); }, 1300);
});

/* ---------- harita ---------- */
function unlocked(id) { return id !== "final" || visited.size >= 4; }
function buildMap() {
  const plan = $("#plan");
  plan.innerHTML = "";
  ROOMS.forEach(r => {
    const b = document.createElement("button");
    b.className = "room";
    b.dataset.id = r.id;
    const open = unlocked(r.id);
    b.disabled = !open;
    const mark = visited.has(r.id) ? "Gezildi" : (open ? "" : "Kilitli: önce diğer salonları gez");
    b.innerHTML = `<span class="no">${r.no}</span><h3>${r.title}</h3><p>${r.sub}</p>${mark ? `<span class="mark">${mark}</span>` : ""}`;
    b.addEventListener("click", () => openRoom(r));
    plan.appendChild(b);
  });
  const n = Math.min(visited.size, 4);
  $("#progress").textContent = visited.size >= 4 ? "Tüm salonlar gezildi. Final salonu açık." : `${n}/4 salon gezildi. Final salonu için hepsini gez.`;
}

/* ---------- oda ---------- */
$("#back").addEventListener("click", () => { buildMap(); show("map"); });

function openRoom(r) {
  visited.add(r.id);
  $("#roomTitle").textContent = r.title;
  $("#roomSub").textContent = r.sub;
  const body = $("#roomBody");
  body.innerHTML = "";
  ({ origin: renderWall, crimes: renderWall, lore: renderLore, play: renderPlay, final: renderFinal })[r.id](body, r.id);
  show("room");
}

/* Salon I ve II: çerçeveli eserler */
function renderWall(body, id) {
  const items = M[id];
  const wall = document.createElement("div");
  wall.className = "wall";
  items.forEach((it, i) => {
    const label = `Exhibit ${String(i + 1).padStart(3, "0")}`;
    const b = document.createElement("button");
    b.className = "exhibit";
    b.innerHTML = `<span class="frame" tabindex="-1">${picHTML(it.img, it.title)}</span><span class="tag"><b>${it.title}</b>${label}</span>`;
    b.addEventListener("click", () => openCard(label, it));
    wall.appendChild(b);
  });
  body.appendChild(wall);
}

function openCard(label, it) {
  const m = $("#modal");
  m.innerHTML = `<div class="card" role="dialog" aria-modal="true">
    <button class="x" aria-label="Kapat">×</button>
    <div class="front-face">
      <div class="pic">${picHTML(it.img, it.title)}</div>
      <p class="label">${label}</p><h3>${it.title}</h3><p>${it.text}</p>
      ${it.secret ? '<button class="flip">Arkasını çevir</button>' : ""}
    </div>
    ${it.secret ? `<div class="back-face"><p class="label">Eserin arkası</p><h3>Gizli not</h3><p>${it.secret}</p><button class="flip">Geri çevir</button></div>` : ""}
  </div>`;
  m.classList.remove("hidden");
  const card = m.querySelector(".card");
  m.querySelectorAll(".flip").forEach(b => b.addEventListener("click", () => card.classList.toggle("flipped")));
  m.querySelector(".x").addEventListener("click", closeModal);
  m.querySelector(".x").focus();
}
function closeModal() { $("#modal").classList.add("hidden"); $("#modal").innerHTML = ""; }
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* Salon III: level timeline */
function renderLore(body) {
  const L = M.lore;
  body.innerHTML = `<div class="xp"><h3>Karakter gelişimi</h3><div class="bar"><i id="xpfill"></i></div><p>%${L.progress} tamamlandı. ${L.remaining}</p></div><div class="steps" id="steps"></div>`;
  L.levels.forEach(l => {
    const b = document.createElement("button");
    b.className = "step";
    b.innerHTML = `<span class="lv">${l.lv}</span><span><h3>${l.title}</h3></span>`;
    b.addEventListener("click", () => openCard(l.lv, l));
    body.querySelector("#steps").appendChild(b);
  });
  setTimeout(() => { const f = $("#xpfill"); if (f) f.style.width = L.progress + "%"; }, 100);
}

/* Salon IV: oyunlar */
function renderPlay(body) {
  body.innerHTML = `<div class="panel" id="quiz"></div><div class="panel"><h3>The Forbidden Button</h3><p>Basma.</p><br><button class="forbidden" id="fb">Asla basma</button><p class="feedback" id="fbmsg"></p></div>`;
  startQuiz();
  let n = 0;
  $("#fb").addEventListener("click", () => {
    $("#fbmsg").textContent = M.forbidden[n % M.forbidden.length];
    n++;
  });
}
function startQuiz() {
  const box = $("#quiz");
  const qs = M.quotes;
  let i = 0, score = 0;
  function ask() {
    if (i >= qs.length) {
      const text = score === qs.length ? "Tam puan. Ziyaretçi mükemmel." : score >= qs.length / 2 ? "Fena değil, bu müzeye layıksın." : "Bu müzeyi tekrar gezmen öneriliyor.";
      box.innerHTML = `<h3>Skor kartı</h3><p class="quote">${score} / ${qs.length}</p><p>${text}</p><br><button class="btn" id="again">Tekrar oyna</button>`;
      $("#again").addEventListener("click", startQuiz);
      return;
    }
    box.innerHTML = `<h3>Kim dedi?</h3><p>Soru ${i + 1} / ${qs.length}</p><p class="quote">${qs[i].q}</p>
      <div class="opts"><button class="opt" data-w="her">${M.name}</button><button class="opt" data-w="you">${M.you}</button></div><p class="feedback" id="fq"></p>`;
    box.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
      const ok = b.dataset.w === qs[i].who;
      if (ok) score++;
      box.querySelectorAll(".opt").forEach(x => x.disabled = true);
      $("#fq").textContent = ok ? "Doğru." : "Yanlış.";
      i++;
      setTimeout(ask, 900);
    }));
  }
  ask();
}

/* Salon V: final */
function renderFinal(body) {
  const F = M.final;
  body.innerHTML = `<button class="envelope" id="env">Mektubu aç</button><div class="letter hidden" id="letter"></div>
    <div class="future hidden" id="future"><h3>Birlikte yapacaklarımız</h3><ul>${F.future.map(x => `<li>${x}</li>`).join("")}</ul></div>
    <div class="hidden" id="end"><p class="big">İyi ki doğdun ${M.name}!</p><p class="note">${M.birthday}: ${M.age}. yaş.</p><br><p class="note">${F.note}</p></div>`;
  $("#env").addEventListener("click", () => {
    $("#env").classList.add("hidden");
    const L = $("#letter");
    L.classList.remove("hidden");
    let k = 0;
    const t = setInterval(() => {
      L.textContent = F.letter.slice(0, ++k);
      if (k >= F.letter.length) {
        clearInterval(t);
        $("#future").classList.remove("hidden");
        $("#end").classList.remove("hidden");
        confetti();
      }
    }, 35);
  });
}

/* ---------- konfeti ---------- */
function confetti() {
  const c = $("#confetti"), x = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const colors = ["#b8914a", "#d6b56e", "#6b2631", "#e8e0cc", "#4f7a5f"];
  const ps = Array.from({ length: 140 }, () => ({
    x: Math.random() * c.width, y: -Math.random() * c.height,
    s: 5 + Math.random() * 7, v: 2 + Math.random() * 3.5, d: Math.random() * 2 - 1,
    c: colors[Math.floor(Math.random() * colors.length)], r: Math.random() * 6
  }));
  let frames = 0;
  (function loop() {
    x.clearRect(0, 0, c.width, c.height);
    ps.forEach(p => {
      p.y += p.v; p.x += p.d; p.r += .08;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r);
      x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); x.restore();
    });
    if (++frames < 330) requestAnimationFrame(loop); else x.clearRect(0, 0, c.width, c.height);
  })();
}
