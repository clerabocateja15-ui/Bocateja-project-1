/* ============================================================
   CLERA JULIANNE BOCATEJA — PORTFOLIO
   Vanilla JS: mobile nav, scroll reveals, form demo, misc
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when a link is tapped
  navMenu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Close menu on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.focus();
    }
  });

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Nav scroll state + back-to-top ---------- */
  const toTop = document.getElementById("toTop");
  const header = document.querySelector(".nav");

  function onScroll() {
    const scrolled = window.scrollY > 40;
    header.classList.toggle("is-scrolled", scrolled);
    toTop.classList.toggle("is-visible", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Contact form (demonstration) ---------- */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  function setStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = "form__status form__status--" + type;
  }

  function validateField(input) {
    const valid = input.checkValidity();
    input.classList.toggle("error", !valid);
    return valid;
  }

  // Live validation feedback
  form.querySelectorAll("input, textarea").forEach(function (field) {
    field.addEventListener("blur", function () { validateField(field); });
    field.addEventListener("input", function () {
      if (field.classList.contains("error")) validateField(field);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fields = Array.from(form.querySelectorAll("input, textarea"));
    const allValid = fields.map(validateField).every(Boolean);

    if (!allValid) {
      setStatus("Please fill in all fields correctly before sending.", "err");
      return;
    }

    // Demo form: no backend — just acknowledge the submission
    const nameInput = document.getElementById("name");
    const name = nameInput.value.trim().split(" ")[0];
    setStatus(
      "Thanks" + (name ? ", " + name : "") +
      "! This is a demo form — your message wasn't actually sent. " +
      "In a real deployment this would connect to a mail service.",
      "ok"
    );
    form.reset();
    fields.forEach(function (f) { f.classList.remove("error"); });
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
