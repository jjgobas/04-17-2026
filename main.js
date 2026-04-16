// ─── PALETTE COLORS for placeholders ───
const colors = [
  ["#FFB3D1", "#FF6B9D"],
  ["#FFD166", "#FF9A76"],
  ["#C77DFF", "#9B5DE5"],
  ["#06D6A0", "#0CB89A"],
  ["#FF6B9D", "#C77DFF"],
  ["#FFD166", "#06D6A0"],
  ["#FF9A76", "#FF6B9D"],
  ["#9B5DE5", "#FFD166"],
  ["#0CB89A", "#C77DFF"],
];

// ─── BUBBLES ───
const bubblesEl = document.getElementById("bubbles");
const bubbleColors = ["#FF6B9D", "#FFD166", "#06D6A0", "#C77DFF", "#FF9A76"];
for (let i = 0; i < 18; i++) {
  const b = document.createElement("div");
  b.className = "bubble";
  const size = 40 + Math.random() * 120;
  b.style.cssText = `
    width:${size}px; height:${size}px;
    left:${Math.random() * 100}%;
    background:${bubbleColors[Math.floor(Math.random() * bubbleColors.length)]};
    animation-duration:${8 + Math.random() * 14}s;
    animation-delay:${-Math.random() * 10}s;
  `;
  bubblesEl.appendChild(b);
}

// ─── STARS ───
const starsEl = document.getElementById("stars");
for (let i = 0; i < 60; i++) {
  const s = document.createElement("span");
  const size = 1 + Math.random() * 3;
  s.style.cssText = `
    width:${size}px; height:${size}px;
    left:${Math.random() * 100}%;
    top:${Math.random() * 100}%;
    animation-delay:${Math.random() * 3}s;
    animation-duration:${2 + Math.random() * 3}s;
  `;
  starsEl.appendChild(s);
}

// ─── CUSTOM CURSOR ───
const cur = document.getElementById("cursor");
const trail = document.getElementById("cursor-trail");
let mx = 0,
  my = 0,
  tx = 0,
  ty = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.transform = `translate(${mx - 9}px, ${my - 9}px)`;
});
function animTrail() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  trail.style.transform = `translate(${tx - 18}px, ${ty - 18}px)`;
  requestAnimationFrame(animTrail);
}
animTrail();

document
  .querySelectorAll("button, .gallery-card, .reason-card, .c-card, .dot")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cur.style.transform += " scale(1.8)";
      cur.style.background = "#FFD166";
    });
    el.addEventListener("mouseleave", () => {
      cur.style.background = "#FF6B9D";
    });
  });

// ─── CONFETTI ───
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const confettiColors = [
  "#FF6B9D",
  "#FFD166",
  "#06D6A0",
  "#C77DFF",
  "#FF9A76",
  "#FFB3D1",
  "#ffffff",
];
let pieces = [];

function createPiece() {
  return {
    x: Math.random() * canvas.width,
    y: -10,
    r: 4 + Math.random() * 6,
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    vx: (Math.random() - 0.5) * 3,
    vy: 2 + Math.random() * 4,
    spin: Math.random() * Math.PI * 2,
    spinV: (Math.random() - 0.5) * 0.2,
    shape: Math.random() > 0.5 ? "circle" : "rect",
    alpha: 1,
  };
}

let confettiActive = true;
let frameCount = 0;

function animConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  frameCount++;

  if (confettiActive && frameCount < 300 && pieces.length < 150) {
    if (Math.random() > 0.3) pieces.push(createPiece());
  }
  if (frameCount >= 300) confettiActive = false;

  pieces = pieces.filter((p) => p.alpha > 0);

  pieces.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.spin += p.spinV;
    if (!confettiActive || p.y > canvas.height * 0.6) p.alpha -= 0.005;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.spin);
    ctx.fillStyle = p.color;
    if (p.shape === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
    }
    ctx.restore();
  });

  requestAnimationFrame(animConfetti);
}
animConfetti();

// Re-trigger confetti on click
document.addEventListener("click", () => {
  confettiActive = true;
  frameCount = 0;
  pieces = [];
});

// ─── GSAP ANIMATIONS ───
gsap.registerPlugin(ScrollTrigger);

// Hero entrance
gsap
  .timeline({ delay: 0.3 })
  .fromTo(
    ".hero-tag",
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.7, ease: "back.out(1.7)" },
    0,
  )
  .fromTo(
    ".hero-title",
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.9, ease: "back.out(1.4)" },
    0.3,
  )
  .fromTo(
    ".hero-subtitle",
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
    0.7,
  );
// Letter box
gsap.from(".letter-box", {
  scrollTrigger: { trigger: "#message", start: "top 70%" },
  opacity: 0,
  y: 60,
  duration: 1,
  ease: "power3.out",
});

gsap.from(".msg-title", {
  scrollTrigger: { trigger: "#message", start: "top 80%" },
  opacity: 0,
  y: 40,
  duration: 0.9,
  ease: "power3.out",
});
