"use strict";

/* ── Mobile nav toggle ───────────────────────────────────── */
const navToggle = document.getElementById("nav-toggle");
const navLinks  = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* ── Fact card perspective tilt ──────────────────────────── */
const aboutFacts = document.querySelector(".about-facts");
const factCards  = aboutFacts ? aboutFacts.querySelectorAll(".fact") : [];

if (aboutFacts && factCards.length) {
  aboutFacts.addEventListener("mousemove", (e) => {
    factCards.forEach((card) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / rect.width;
      const dy     = (e.clientY - cy) / rect.height;
      const rotX   = (-dy * 8).toFixed(2);
      const rotY   = ( dx * 8).toFixed(2);
      card.style.transform =
        `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
    });
  });

  aboutFacts.addEventListener("mouseleave", () => {
    factCards.forEach((card) => {
      card.style.transform = "";
    });
  });
}

/* ── Scroll-reveal ───────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

const revealTargets = [
  ".about-text", ".about-facts",
  ".skill-group",
  ".timeline-item",
  ".project-card",
  ".edu-card",
  ".contact-container",
];

revealTargets.forEach((selector) => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${i * 0.06}s`;
    revealObserver.observe(el);
  });
});

/* ── Active nav link on scroll ───────────────────────────── */
const sections    = document.querySelectorAll("section[id]");
const allNavLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        allNavLinks.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => sectionObserver.observe(s));

/* ── Navbar opacity on scroll ────────────────────────────── */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.style.background =
    window.scrollY > 10
      ? "rgba(10,14,26,0.97)"
      : "rgba(10,14,26,0.88)";
}, { passive: true });
