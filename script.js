const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Reveal sections as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".section-heading, .inventory-window, .skill-card, .project-card, .quest-box, .contact-card, .hero-copy, .hero-visual, .player-stats > div, .profile-details > div"
);
revealTargets.forEach(element => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  // Toggle visibility in BOTH directions: elements fade in when entering
  // the viewport and fade out again when leaving it, including while scrolling up.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle("visible", entry.isIntersecting);
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -4% 0px"
  });

  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("visible"));
}


// Tiny Minecraft-style UI click sound. Audio starts only after a user interaction.
let audioContext;
function playPixelClick() {
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") audioContext.resume();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(620, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(310, audioContext.currentTime + 0.055);
    gain.gain.setValueAtTime(0.045, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.065);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.07);
  } catch (_) { /* Audio is optional; the site works without it. */ }
}
document.addEventListener("click", event => {
  if (event.target.closest("a, button, .slot, .project-card")) playPixelClick();
});


// Blue pixel progress bar follows the visitor's scroll position.
const progressTrack = document.querySelector(".scroll-progress");
const progressFill = document.querySelector(".scroll-progress-fill");
let progressTicking = false;
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
  progressFill.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuenow", String(Math.round(progress)));
  progressTicking = false;
}
window.addEventListener("scroll", () => {
  if (!progressTicking) {
    window.requestAnimationFrame(updateScrollProgress);
    progressTicking = true;
  }
}, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();
