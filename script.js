/**
 * SpireX Foundation — Home Page JavaScript
 * Clean, vanilla JS module designed for easy reuse across team pages.
 */
(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navBackdrop = document.getElementById("nav-backdrop");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const backToTop = document.getElementById("back-to-top");
  const currentYearEl = document.getElementById("current-year");
  const toastEl = document.getElementById("toast");

  const registerModal = document.getElementById("register-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalTriggers = document.querySelectorAll('[data-open-modal="register"]');
  const registerForm = document.getElementById("register-form");
  const formFeedback = document.getElementById("form-feedback");

  let toastTimer = null;
  let lastFocusedElement = null;

  /* -------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------- */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* -------------------------------------------------------------------
     2. Toast Notification Helper
     ------------------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }

    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  /* -------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------- */
  function setMenuState(isOpen) {
    if (!menuToggle || !primaryNav || !navBackdrop) return;
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("open", isOpen);
    navBackdrop.hidden = !isOpen;
    document.body.classList.toggle("menu-open", isOpen);
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav && primaryNav.classList.contains("open");
      setMenuState(!isOpen);
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener("click", () => setMenuState(false));
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      setMenuState(false);
    }
  });

  /* -------------------------------------------------------------------
     4. Header Scroll Shadow, Back-to-Top, and Active Section Highlight
     ------------------------------------------------------------------- */
  const trackedSections = Array.from(document.querySelectorAll("main section[id]"));

  function updateOnScroll() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("scrolled", scrollY > 18);
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollY > 420);
    }

    // Highlight active in-page navigation link
    if (trackedSections.length > 0) {
      const offset = (header ? header.offsetHeight : 76) + 90;
      let activeId = "home";

      for (const section of trackedSections) {
        if (scrollY + offset >= section.offsetTop) {
          activeId = section.id;
        }
      }

      const mappedId = activeId === "mission-vision" || activeId === "why-spirex"
        ? "about"
        : activeId;

      navLinks.forEach((link) => {
        const sectionKey = link.getAttribute("data-section");
        if (sectionKey) {
          link.classList.toggle("active", sectionKey === mappedId);
        }
      });
    }
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  /* -------------------------------------------------------------------
     5. Smooth Back-to-Top Button
     ------------------------------------------------------------------- */
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -------------------------------------------------------------------
     6. Placeholder Social Links (Avoid awkward page jump)
     ------------------------------------------------------------------- */
  document.querySelectorAll("[data-placeholder]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      const label = el.getAttribute("data-placeholder") || "Placeholder link";
      showToast(`${label} — ready for official URL.`);
    });
  });

  /* -------------------------------------------------------------------
     7. Registration / Get Started Modal
     ------------------------------------------------------------------- */
  function openModal() {
    if (!registerModal) return;
    setMenuState(false);
    lastFocusedElement = document.activeElement;
    registerModal.hidden = false;
    document.body.classList.add("modal-open");

    if (formFeedback) {
      formFeedback.textContent = "";
      formFeedback.className = "form-feedback";
    }

    const firstInput = registerModal.querySelector("input");
    if (firstInput) {
      window.setTimeout(() => firstInput.focus(), 50);
    }
  }

  function closeModal() {
    if (!registerModal || registerModal.hidden) return;
    registerModal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", openModal);
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (registerModal) {
    registerModal.addEventListener("click", (event) => {
      if (event.target === registerModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (registerModal && !registerModal.hidden) {
        closeModal();
      } else if (primaryNav && primaryNav.classList.contains("open")) {
        setMenuState(false);
      }
    }
  });

  /* Client-side Preview Form Validation */
  if (registerForm && formFeedback) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("reg-name");
      const emailInput = document.getElementById("reg-email");
      const interestInput = document.getElementById("reg-interest");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const interest = interestInput ? interestInput.value : "";
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 2) {
        formFeedback.textContent = "Please enter your full name.";
        formFeedback.className = "form-feedback error";
        if (nameInput) nameInput.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.textContent = "Please enter a valid email address.";
        formFeedback.className = "form-feedback error";
        if (emailInput) emailInput.focus();
        return;
      }

      if (!interest) {
        formFeedback.textContent = "Please select an area of interest.";
        formFeedback.className = "form-feedback error";
        if (interestInput) interestInput.focus();
        return;
      }

      formFeedback.textContent = `Thanks, ${name}! Preview validated (no backend connected).`;
      formFeedback.className = "form-feedback success";
      registerForm.reset();
    });
  }

  /* -------------------------------------------------------------------
     8. Subtle Scroll Reveal Animation
     ------------------------------------------------------------------- */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  }
})();
