"use strict";

/* =====================================================================
   CONFIG — EDIT EVERYTHING IN THIS BLOCK TO PERSONALISE THE WEBSITE
   ===================================================================== */
const CONFIG = {
  herName: "My Bubba. My Loveyy, Manit",          // Her name (or nickname), used in the letter
  yourName: "drei",       // Your name, used in the letter signature

  // MUSIC: put "Dandelions" by Ruth B in the same folder as index.html, named dandelions.mp3.
  // (If the file is missing, the music button simply hides itself.)
  music: "dandelions.mp3",

  // LOVE LETTER: {her} and {you} are replaced by the names above. Blank lines = new paragraphs.
  letter:
`My dearest {her},

December 22 will always be a special date for me, because it's the day the world gave me someone worth celebrating, and the day I get to celebrate the love we share.

I may not always find the right words to express how much you mean to me, but I hope you never forget how grateful I am to have you. Thank you for being my happiness, my comfort, and one of the most beautiful parts of my life.
This year, December 22 is a day for you and a day for us. I do not have the perfect words, only this: thank you for being exactly who you are, and for letting me love you.

Happiest 20th birthday, bubba. Happy anniversary, my love.

I love to spend every lifetime with you.`,
  signature: "Forever yours, drei",

  // PHOTOS: replace each src with your picture (e.g. "photos/us1.jpg") and edit the captions.
  // Leave src as "" to show a pretty placeholder frame. Add or remove lines freely.
  memories: [
    { src: "photos/theresa1.jpg", caption: "Studying moments" },
    { src: "photos/theresa2.jpg", caption: "My no.1 supporter" },
    { src: "photos/theresa3.jpg", caption: "Cinema Date" },
    { src: "photos/theresa4.jpeg", caption: "Model yan silaaaa" },
    { src: "photos/theresa5.jpg", caption: "My favourite memory" },
    { src: "photos/theresa6.jpg", caption: "A moment to remember" },
    { src: "photos/theresa7.jpg", caption: "Always better together" },
    { src: "photos/theresa_run.jpg", caption: "Our running era" }
  ]
};

/* ===================================================================== */

const $ = (sel) => document.querySelector(sel);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fill = (t) => t.replace("{her}", CONFIG.herName).replace("{you}", CONFIG.yourName);

/* ---------- Scene navigation: each button reveals the next scene ---------- */
function reveal(id) {
  const scene = document.getElementById(id);
  if (!scene) return;
  scene.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    scene.classList.add("show");
    scene.scrollIntoView({ behavior: "smooth", block: "start" });
    scene.dispatchEvent(new Event("shown"));
  }));
}
document.querySelectorAll("[data-next]").forEach((btn) =>
  btn.addEventListener("click", () => {
    startMusic();
    reveal(btn.dataset.next);
  })
);

/* ---------- Opening stars ---------- */
(function makeStars() {
  const box = $("#stars");
  for (let i = 0; i < 36; i++) {
    const s = document.createElement("span");
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;` +
      `animation-delay:${Math.random() * 3}s;animation-duration:${2 + Math.random() * 3}s`;
    box.appendChild(s);
  }
})();

/* ---------- Music (starts only after she clicks something) ---------- */
const audio = new Audio();
const musicBtn = $("#music");
let musicStarted = false;
audio.loop = true;
audio.volume = 0.6;
audio.preload = "none";
audio.addEventListener("error", () => { musicBtn.hidden = true; });
if (CONFIG.music) audio.src = CONFIG.music; else musicBtn.hidden = true;

function setMusicUI(on) {
  musicBtn.setAttribute("aria-pressed", String(on));
  musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
}
function startMusic() {
  if (musicStarted || !CONFIG.music) return;
  musicStarted = true;
  audio.play().then(() => setMusicUI(true)).catch(() => { musicStarted = false; });
}
musicBtn.addEventListener("click", () => {
  if (audio.paused) { audio.play().then(() => setMusicUI(true)).catch(() => {}); musicStarted = true; }
  else { audio.pause(); setMusicUI(false); }
});

/* ---------- Envelope + typing letter ---------- */
const envelope = $("#envelope");
envelope.addEventListener("click", () => {
  if (envelope.classList.contains("opened")) return;
  envelope.classList.add("opened");
  setTimeout(() => {
    $("#env-wrap").classList.add("gone");
    setTimeout(() => {
      $("#env-wrap").hidden = true;
      $("#letter").hidden = false;
      typeLetter();
    }, 600);
  }, 2100);
});

function typeLetter() {
  const text = fill(CONFIG.letter);
  const out = $("#typed");
  const letter = $("#letter");
  let i = 0, done = false, timer;

  function finish() {
    if (done) return;
    done = true;
    clearInterval(timer);
    out.textContent = text;
    letter.classList.add("typed-done");
    letter.style.cursor = "default";
    $("#sign").textContent = fill(CONFIG.signature);
    $("#sign").hidden = false;
    $("#letter-next").hidden = false;
    setTimeout(() => $("#letter-next").scrollIntoView({ behavior: "smooth", block: "nearest" }), 100);
  }
  letter.addEventListener("click", finish); // tap the letter to read it all at once
  if (reduceMotion) return finish();
  timer = setInterval(() => {
    out.textContent = text.slice(0, ++i);
    if (i % 45 === 0) letter.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (i >= text.length) finish();
  }, 32);
}

/* ---------- Bouquet (SVG generated here; blooms when the scene is shown) ---------- */
(function buildBouquet() {
  // [x, y, size, colour, bloom delay in seconds]
  const flowers = [
    [150, 80, 46, "#e8a0ad", 0.8], [88, 128, 38, "#a63d4a", 1.2], [212, 126, 38, "#f6d6d8", 1.6],
    [48, 196, 30, "#f0b8bf", 2.0], [252, 194, 30, "#c4566a", 2.4], [150, 170, 34, "#fbe9e4", 2.8]
  ];
  let svg = "";
  flowers.forEach(([x, y, r]) => {
    svg += `<path class="stem" d="M150 340 C150 290 ${x} 260 ${x} ${y + r * 0.4}"/>`;
    svg += `<ellipse class="leaf" cx="${(x + 150) / 2}" cy="${(y + 330) / 2}" rx="7" ry="16" transform="rotate(${x < 150 ? -40 : 40} ${(x + 150) / 2} ${(y + 330) / 2})"/>`;
  });
  svg += `<path d="M95 262 L205 262 L170 350 L130 350 Z" fill="#f2dcc4" opacity=".95"/>` +
         `<path d="M130 350 L170 350 L205 262 L150 290 Z" fill="#e7d3bd"/>` +
         `<path d="M150 300 q-22 -16 -26 4 q14 14 26 -4 q12 18 26 -4 q-4 -20 -26 4z" fill="#a63d4a"/>`;
  flowers.forEach(([x, y, r, color, d]) => {
    let petals = "";
    for (let k = 0; k < 8; k++) {
      petals += `<ellipse cx="${x}" cy="${y - r * 0.55}" rx="${r * 0.38}" ry="${r * 0.6}" fill="${color}" stroke="rgba(166,61,74,.25)" stroke-width="1" transform="rotate(${k * 45} ${x} ${y})"/>`;
    }
    svg += `<g class="bloom" style="--d:${d}s;transform-origin:${x}px ${y}px">${petals}<circle cx="${x}" cy="${y}" r="${r * 0.22}" fill="#f3c97a"/></g>`;
  });
  $("#bouquet").innerHTML = svg;
})();

/* ---------- Memories gallery (scrapbook polaroids) ---------- */
(function buildGallery() {
  const box = $("#gallery");
  CONFIG.memories.forEach((m, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid";
    fig.style.setProperty("--r", ((i % 2 ? 1 : -1) * (1 + (i * 1.3) % 3)).toFixed(1) + "deg");
    const frame = m.src ? document.createElement("img") : document.createElement("div");
    if (m.src) { frame.src = m.src; frame.alt = m.caption; frame.loading = "lazy"; }
    else { frame.className = "ph"; frame.textContent = "♥"; frame.setAttribute("role", "img"); frame.setAttribute("aria-label", "Photo placeholder"); }
    const cap = document.createElement("figcaption");
    cap.textContent = m.caption;
    fig.append(frame, cap);
    box.appendChild(fig);
  });
})();

/* ---------- Special day: the date counts up to 22 ---------- */
$("#scene-day").addEventListener("shown", () => {
  const el = $("#day-num");
  let n = 1;
  if (reduceMotion) { el.textContent = 22; return; }
  const t = setInterval(() => { el.textContent = ++n; if (n >= 22) clearInterval(t); }, 90);
});

/* ---------- Floating hearts & petals ---------- */
const fx = $("#fx");
const small = innerWidth < 700;
let cap = small ? 12 : 24;
function spawn() {
  if (fx.childElementCount >= cap) return;
  const heart = Math.random() < 0.55;
  const e = document.createElement("span");
  const size = heart ? 12 + Math.random() * 18 : 10 + Math.random() * 10;
  e.className = "p " + (heart ? "heart" : "petal");
  if (heart) { e.textContent = "♥"; e.style.fontSize = size + "px"; }
  else { e.style.width = e.style.height = size + "px"; }
  e.style.left = Math.random() * 100 + "vw";
  e.style.setProperty("--dur", 9 + Math.random() * 7 + "s");
  e.style.setProperty("--dx", Math.random() * 160 - 80 + "px");
  e.style.setProperty("--r", Math.random() * 540 - 270 + "deg");
  e.addEventListener("animationend", () => e.remove());
  fx.appendChild(e);
}
let fxTimer = setInterval(spawn, small ? 1400 : 900);
document.addEventListener("visibilitychange", () => {
  clearInterval(fxTimer);
  if (!document.hidden) fxTimer = setInterval(spawn, small ? 1400 : 900);
});

/* ---------- Final scene: a burst of hearts, then a gentle shower ---------- */
$("#scene-final").addEventListener("shown", () => {
  cap = small ? 22 : 40;
  const burst = setInterval(spawn, 180);
  setTimeout(() => { clearInterval(burst); cap = small ? 14 : 28; }, 7000);
});
$("#replay").addEventListener("click", () => {
  document.getElementById("scene-open").scrollIntoView({ behavior: "smooth" });
});
