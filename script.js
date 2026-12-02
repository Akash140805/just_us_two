
/* ✏️ Edit these to make it yours */
const CONFIG = {
  you: "love",
  them: "love",
  letter: [
    "Happy 15 th Monthsary 💗",
    "Today as we celebrate our monthsary, I feel so nostalgic thinking about the day when we expressed our feelings for each other. I can never have the words to describe the feeling, and since then every day has been magical with you being in my life.",
    "Some days we are tired, while some days we are full of energy talking till late at night, but in all those days one thing was always present: your care that gives me the relief and motivation for the next day. I see you working through adverse situations and still supporting me. I am so thankful to god that he considered me worthy enough to give me the opportunity to be with you.",
    "I wish the time would come soon when we can live together, and there is no distance between us ever. Thank you for everything that you do for me, and I promise that soon everything will become okay and we will achieve all the dreams that we have together.",
    // "Thank you for your laughter, your patience, and for choosing me every single day. I promise to keep choosing you right back.",
    // "If I could, I’d fold every sunset, every silly joke and every warm hug into this letter and send them all to you.",
    // "Here’s to the months behind us, and to every month still waiting for us. I can’t wait to see how beautiful it gets.",
    "I love you — today, tomorrow, and for all the monthsaries to come. 🌸"
  ],
  sign: "Forever yours, {you} 💗"
};

const $ = s => document.querySelector(s);

const fill = t =>
  t.replaceAll("{you}", CONFIG.you)
   .replaceAll("{them}", CONFIG.them);

// $("#sub").textContent = fill("{them}, I made something for you ♡");
$("#to").textContent = fill("My always");

/* Sky: clouds + floating hearts */
const sky = $("#sky");

const R = (a, b) => a + Math.random() * (b - a);

for (let i = 0; i < 8; i++) {
  const c = document.createElement("i");
  c.className = "cloud";

  c.style.cssText = `
    top: ${R(3, 78)}vh;
    --s: ${R(240, 480)}px;
    --o: ${R(.45, .9)};
    animation-duration: ${R(70, 130)}s;
    animation-delay: -${R(0, 120)}s
  `;

  sky.appendChild(c);
}

for (let i = 0; i < 14; i++) {
  const h = document.createElement("span");
  h.className = "bh";
  h.textContent = "♥";

  h.style.cssText = `
    left: ${R(2, 96)}%;
    font-size: ${R(12, 26)}px;
    animation-duration: ${R(12, 24)}s;
    animation-delay: -${R(0, 24)}s
  `;

  sky.appendChild(h);
}

/* Music: a soft synthesized music-box lullaby */

/* Music: Your Own MP3 with Fade In and Fade Out */

const music = new Audio("music.mp3");

music.loop = true;
music.volume = 0;

let on = false;
let fadeInterval = null;

function ui() {
  const b = $("#mus");

  b.classList.toggle("off", !on);
  b.setAttribute("aria-pressed", on);
}

/* Smooth Fade In */
function fadeIn() {
  clearInterval(fadeInterval);

  music.volume = 0;

  music.play().then(() => {
    let volume = 0;

    fadeInterval = setInterval(() => {
      volume += 0.02;

      if (volume >= 0.5) {
        volume = 0.5;
        clearInterval(fadeInterval);
      }

      music.volume = volume;
    }, 50);

  }).catch(error => {
    console.log("Music could not play:", error);
    on = false;
    ui();
  });
}

/* Smooth Fade Out */
function fadeOut() {
  clearInterval(fadeInterval);

  let volume = music.volume;

  fadeInterval = setInterval(() => {
    volume -= 0.02;

    if (volume <= 0) {
      volume = 0;

      clearInterval(fadeInterval);
      music.pause();
      music.currentTime = 0;
    }

    music.volume = volume;
  }, 50);
}

/* Music ON */
function musicOn() {
  if (on) return;

  on = true;
  ui();

  fadeIn();
}

/* Music OFF */
function musicOff() {
  if (!on) return;

  on = false;
  ui();

  fadeOut();
}

/* Music Button */
$("#mus").onclick = () => {
  on ? musicOff() : musicOn();
};

/* Pause when tab is hidden */
// document.addEventListener("visibilitychange", () => {
//   if (document.hidden && on) {
//     music.pause();
//   } else if (!document.hidden && on) {
//     music.play();
//   }
// });


/* Flower shower */
const fx = $("#fx");

const FL = ["🌸", "🌷", "🌹", "💗",];

let SI, OT, ST;


function shower() {
  let n = 0;

  clearInterval(SI);

  SI = setInterval(() => {
    if (n++ >= 28) {
      return clearInterval(SI);
    }

    const f = document.createElement("span");

    f.className = "petal";
    f.textContent = FL[R(0, FL.length) | 0];

    f.style.cssText = `
      left: ${R(5, 95)}vw;
      font-size: ${R(14, 23)}px;
      --dx: ${R(-35, 35)}px;
      --r: ${R(-180, 180)}deg;
      animation-duration: ${R(8, 12)}s
    `;

    fx.appendChild(f);

    f.onanimationend = () => f.remove();

  }, 280);
}


function burst() {
  const r = $("#env").getBoundingClientRect();

  for (let i = 0; i < 14; i++) {
    const h = document.createElement("span");

    h.className = "pop";
    h.textContent = i % 3 ? "💗" : "✨";

    h.style.cssText = `
      left: ${r.left + r.width / 2}px;
      top: ${r.top + r.height / 2}px;
      font-size: ${R(16, 28)}px;
      --dx: ${R(-170, 170)}px;
      --dy: ${R(-260, -60)}px
    `;

    fx.appendChild(h);

    h.onanimationend = () => h.remove();
  }
}

/* Letter */
const sc = $("#scroll");
const letter = $("#letter");
const lines = [];

function add(txt, cls) {
  const p = document.createElement("p");

  p.className = "line " + (cls || "");
  p.textContent = fill(txt);

  sc.appendChild(p);
  lines.push(p);

  return p;
}

add("Dear {them},", "hi");

CONFIG.letter.forEach(t => add(t));

const last = add(CONFIG.sign, "sign");

// last.classList.add("show");


let q = 0;
let fired = false;

const io = "IntersectionObserver" in window
  ? new IntersectionObserver(es => {
      es.forEach(e => {
        if (!e.isIntersecting) return;

        const el = e.target;

        io.unobserve(el);

        el.style.transitionDelay = (q++ * .5) + "s";
        el.classList.add("show");

        if (el === last && !fired) {
          fired = true;
          ST = setTimeout(shower, 1800);
        }
      });

      setTimeout(() => q = 0, 60);
    }, {
      root: sc,
      threshold: .6
    })
  : null;



function openLetter() {
  letter.classList.add("show");
  letter.setAttribute("aria-hidden", "false");

  OT = setTimeout(() => {
    lines.forEach(l => {
      if (io) {
        io.observe(l);
      } else {
        l.classList.add("show");
      }
    });
  }, 900);

  $("#close").focus({ preventScroll: true });
  $("#rstw").hidden = false;
}



function closeLetter() {
  letter.classList.remove("show");
  letter.setAttribute("aria-hidden", "true");

  $("#hint").textContent = "Tap the envelope to read it again 💌";

  $("#env").focus({ preventScroll: true });
}

$("#close").onclick = closeLetter;

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && letter.classList.contains("show")) {
    closeLetter();
  }
});

/* Envelope */
let opened = false;

const env = $("#env");

env.onclick = () => {
  if (opened) return openLetter();

  opened = true;

  musicOn();
  burst();

  $("#stage").classList.add("open");
  env.classList.add("open");

  $("#hint").textContent = "A little love note is coming out… 💗";

  env.setAttribute("aria-label", "Read your letter");

  setTimeout(openLetter, 2300);
};

/* Replay */
$("#rst").onclick = () => {
  clearTimeout(OT);
  clearTimeout(ST);
  clearInterval(SI);

  fx.innerHTML = "";

  letter.classList.remove("show");
  letter.setAttribute("aria-hidden", "true");

  lines.forEach(l => {
    io && io.unobserve(l);

    l.classList.remove("show");
    l.style.transitionDelay = "";
  });

  sc.scrollTop = 0;

  fired = false;
  q = 0;
  opened = false;
  step = 0;

  $("#stage").classList.remove("open");
  env.classList.remove("open");

  env.setAttribute("aria-label", "Open your letter");

  $("#hint").textContent = "Tap the envelope 💌";

  musicOff();

  $("#rstw").hidden = true;

  env.focus({ preventScroll: true });
};
