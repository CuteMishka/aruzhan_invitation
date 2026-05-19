// ====== НАСТРОЙКИ СОБЫТИЯ ======
const EVENT = {
  name: "Аружан",
  date: new Date(2026, 8, 12, 18, 0, 0), // 12 қыркүйек 2026, 18:00
  venue: "Alikhan Saltanat Sarayi",
  address: "Алматы қаласы",
  mapsUrl: "https://2gis.kz/almaty/geo/70000001111056659"
};
// =================================

const MONTHS_KK = [
  "қаңтар","ақпан","наурыз","сәуір","мамыр","маусым",
  "шілде","тамыз","қыркүйек","қазан","қараша","желтоқсан"
];
const MONTH_TITLE_KK = [
  "Қаңтар","Ақпан","Наурыз","Сәуір","Мамыр","Маусым",
  "Шілде","Тамыз","Қыркүйек","Қазан","Қараша","Желтоқсан"
];

// ===== Hero date =====
document.getElementById("hero-day").textContent = EVENT.date.getDate();
document.getElementById("hero-month").textContent = MONTHS_KK[EVENT.date.getMonth()];
document.getElementById("hero-year").textContent = EVENT.date.getFullYear();

// ===== Map link =====
const mapLink = document.getElementById("map-link");
mapLink.href = EVENT.mapsUrl;

// ===== Countdown =====
function pad(n) { return String(n).padStart(2, "0"); }
function tickCountdown() {
  const now = new Date();
  let diff = EVENT.date - now;
  if (diff < 0) diff = 0;
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  document.getElementById("cd-days").textContent = pad(d);
  document.getElementById("cd-hours").textContent = pad(h);
  document.getElementById("cd-minutes").textContent = pad(m);
  document.getElementById("cd-seconds").textContent = pad(s);
}
tickCountdown();
setInterval(tickCountdown, 1000);

// ===== Calendar (Дс-Жс) =====
function buildCalendar() {
  const y = EVENT.date.getFullYear();
  const m = EVENT.date.getMonth();
  document.getElementById("cal-title").textContent = `${MONTH_TITLE_KK[m]} ${y}`;

  const first = new Date(y, m, 1);
  let firstWeekday = first.getDay() - 1;
  if (firstWeekday < 0) firstWeekday = 6;
  const daysInMonth = new Date(y, m + 1, 0).getDate();

  const container = document.getElementById("cal-days");
  container.innerHTML = "";

  for (let i = 0; i < firstWeekday; i++) {
    const e = document.createElement("div");
    e.className = "cal-day empty";
    container.appendChild(e);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const e = document.createElement("div");
    e.className = "cal-day";
    if (d === EVENT.date.getDate()) e.classList.add("highlight");
    e.textContent = d;
    container.appendChild(e);
  }
}
buildCalendar();

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      entry.target.style.transitionDelay = delay + "ms";
      entry.target.classList.add("visible");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });

revealEls.forEach(el => io.observe(el));

// ===== Ornament draw-on-scroll =====
const ornamentPaths = document.querySelectorAll(".ornament-draw");
const ornIo = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("drawn");
      ornIo.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });
ornamentPaths.forEach(p => ornIo.observe(p));

// ===== Shanyrak draw-on-scroll =====
const shanyrakPaths = document.querySelectorAll(".shanyrak-draw");
const shIo = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("drawn");
      shIo.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
shanyrakPaths.forEach(p => shIo.observe(p));

// ===== Splash Screen hide =====
const splash = document.getElementById("splash");
setTimeout(() => {
  splash.classList.add("hidden");
}, 3000);

// ===== Typing effect for hero-pre =====
const heroPre = document.querySelector(".hero-pre");
const originalText = heroPre.textContent;
heroPre.textContent = "";
let charIndex = 0;

function typeWriter() {
  if (charIndex < originalText.length) {
    heroPre.textContent += originalText.charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, 180);
  }
}

// Start typing after splash disappears + small delay
setTimeout(typeWriter, 3400);
