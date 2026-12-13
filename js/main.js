import { initAudio, startMusic } from "./audio.js";
import { initModal } from "./modal.js";

// Active link + mobile menu
const page = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(a => {
  if (a.getAttribute("href") === page) { a.classList.add("active"); a.setAttribute("aria-current", "page"); }
});
const toggle = document.querySelector(".nav-toggle"), links = document.querySelector(".nav-links");
toggle?.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Landing particles
const p = document.querySelector(".particles");
if (p) for (let i = 0; i < 28; i++) {
  const s = document.createElement("span");
  s.style.left = Math.random() * 100 + "%";
  s.style.animationDuration = 8 + Math.random() * 10 + "s";
  s.style.animationDelay = Math.random() * 10 + "s";
  p.appendChild(s);
}

// ENTER EGYPT: start music, fade out, navigate
document.getElementById("enter-egypt")?.addEventListener("click", async e => {
  e.preventDefault();
  await startMusic();
  document.body.classList.add("leaving");
  setTimeout(() => (location.href = "cairo.html"), 400);
});

initAudio();
initModal();
