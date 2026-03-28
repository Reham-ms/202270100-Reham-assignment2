"use strict";

const qs = (sel) => document.querySelector(sel);
const qsa = (sel) => document.querySelectorAll(sel);

const themeToggle = qs("#themeToggle");
const navToggle = qs("#navToggle");
const navMenu = qs("#navMenu");
const greeting = qs("#greeting");
const yearEl = qs("#year");

const form = qs("#contactForm");
const nameInput = qs("#name");
const emailInput = qs("#email");
const messageInput = qs("#message");

const nameError = qs("#nameError");
const emailError = qs("#emailError");
const messageError = qs("#messageError");
const formStatus = qs("#formStatus");

const filterButtons = qsa(".filter-btn");
const projectCards = qsa(".project");
const projectsEmptyMessage = qs("#projectsEmptyMessage");

const revealItems = qsa(".reveal");

// ---------- Greeting ----------
function setGreeting() {
    if (!greeting) return;

    const hour = new Date().getHours();
    let text = "Welcome to my portfolio.";

    if (hour >= 5 && hour < 12) {
        text = "Good morning! Welcome to my portfolio.";
    } else if (hour >= 12 && hour < 18) {
        text = "Good afternoon! Welcome to my portfolio.";
    } else {
        text = "Good evening! Welcome to my portfolio.";
    }

    greeting.textContent = `${text} Built with HTML, CSS, and JavaScript.`;
}

// ---------- Theme ----------
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
        themeToggle.textContent = theme === "light" ? "☀️ Theme" : "🌙 Theme";
    }
}

function initTheme() {
    const saved = localStorage.getItem("theme");
    const prefersLight =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: light)").matches;

    const theme = saved || (prefersLight ? "light" : "dark");
    applyTheme(theme);
}

themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
});

// ---------- Mobile nav ----------
navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu?.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.tagName === "A") {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    }
});

// ---------- Smooth scrolling ----------
document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;

    const id = a.getAttribute("href");
    if (!id || id === "#") return;

    const el = document.querySelector(id);
    if (!el) return;

    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ---------- Project filtering ----------
function filterProjects(category) {
    let visibleCount = 0;

    projectCards.forEach((card) => {
        const cardCategory = card.dataset.category;

        if (category === "all" || cardCategory === category) {
            card.classList.remove("is-hidden");
            visibleCount++;
        } else {
            card.classList.add("is-hidden");
        }
    });

    if (projectsEmptyMessage) {
        projectsEmptyMessage.hidden = visibleCount !== 0;
    }
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const category = button.dataset.filter;

        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        filterProjects(category);
    });
});

// ---------- Form validation ----------
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(el, msg) {
    if (el) el.textContent = msg;
}

function setFieldState(field, hasError) {
    if (!field) return;
    field.classList.toggle("error-field", hasError);
}

function clearErrors() {
    setError(nameError, "");
    setError(emailError, "");
    setError(messageError, "");

    setFieldState(nameInput, false);
    setFieldState(emailInput, false);
    setFieldState(messageInput, false);

    if (formStatus) {
        formStatus.textContent = "";
        formStatus.classList.remove("success", "fail");
    }
}

form?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    let ok = true;

    if (name.length < 2) {
        setError(nameError, "Please enter at least 2 characters.");
        setFieldState(nameInput, true);
        ok = false;
    }

    if (!isValidEmail(email)) {
        setError(emailError, "Please enter a valid email address.");
        setFieldState(emailInput, true);
        ok = false;
    }

    if (message.length < 10) {
        setError(messageError, "Message should be at least 10 characters.");
        setFieldState(messageInput, true);
        ok = false;
    }

    if (!ok) {
        if (formStatus) {
            formStatus.textContent = "Please correct the highlighted fields and try again.";
            formStatus.classList.add("fail");
        }
        return;
    }

    if (formStatus) {
        formStatus.textContent = "Thanks! Your message was validated successfully.";
        formStatus.classList.add("success");
    }

    form.reset();
});

// ---------- Reveal on scroll ----------
function initReveal() {
    if (!("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealItems.forEach((item) => observer.observe(item));
}

// ---------- Footer year ----------
function setYear() {
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}

// ---------- Init ----------
setGreeting();
initTheme();
setYear();
initReveal();
filterProjects("all");