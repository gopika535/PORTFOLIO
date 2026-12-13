// Typing animation in hero section
const phrases = [
  "full-stack web apps.",
  "Spring Boot REST APIs.",
  "responsive React & Next.js UIs.",
  "clean, reliable software."
];

const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function typeLoop(i = 0, chars = 0, deleting = false) {
  if (!typedEl) return;
  const text = phrases[i];
  typedEl.textContent = text.slice(0, chars);

  let delay = deleting ? 32 : 70;
  if (!deleting && chars === text.length) {
    deleting = true;
    delay = 1700;
  } else if (deleting && chars === 0) {
    deleting = false;
    i = (i + 1) % phrases.length;
    delay = 380;
  }

  setTimeout(() => typeLoop(i, chars + (deleting ? -1 : 1), deleting), delay);
}

if (typedEl) {
  if (reduceMotion) {
    typedEl.textContent = phrases[0];
  } else {
    typeLoop();
  }
}

// Theme toggle (persisted in localStorage)
const rootEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark" || savedTheme === "light") {
  rootEl.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const current = rootEl.getAttribute("data-theme") || (prefersDark ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    rootEl.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Highlight active section in navbar
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll("#navLinks a[href^='#']");

if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((section) => observer.observe(section));
}

// Toast helper
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

// Copy-to-clipboard buttons
document.querySelectorAll(".copy-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.getAttribute("data-copy");
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      const original = button.textContent;
      button.textContent = "Copied!";
      showToast(`Copied "${value}" to clipboard`);
      setTimeout(() => {
        button.textContent = original;
      }, 1800);
    } catch {
      showToast(`Please copy manually: ${value}`);
    }
  });
});

// Contact form handling (opens pre-filled email client)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("messageSubject").value.trim();
    const message = document.getElementById("messageBody").value.trim();

    if (!name || !email || !subject || !message) {
      formStatus.textContent = "Please fill in all fields before sending.";
      formStatus.classList.add("error");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.classList.add("error");
      return;
    }

    formStatus.classList.remove("error");
    formStatus.textContent = "Opening your email client with the composed message...";

    const bodyText = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl =
      `mailto:gopikasranganathan@gmail.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    showToast("Email draft ready!");
  });
}

// Dynamic footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
