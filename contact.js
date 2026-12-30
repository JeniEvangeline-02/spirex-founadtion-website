(() => {
  // Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navBackdrop = document.getElementById("nav-backdrop");

  const closeMenu = () => {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (navBackdrop) navBackdrop.hidden = true;
  };

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("menu-open", isOpen);
      if (navBackdrop) navBackdrop.hidden = !isOpen;
    });
    if (navBackdrop) navBackdrop.addEventListener("click", closeMenu);
  }

  // Contact Form Validation
  const form = document.getElementById("contactForm");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const setError = (field, hasError) => {
    const group = field.closest(".form-group");
    if (!group) return;
    group.classList.toggle("has-error", hasError);
    field.classList.toggle("invalid", hasError);
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateField = (field) => {
    const val = field.value.trim();
    switch (field.id) {
      case "contactName":
        setError(field, val.length < 2);
        return val.length >= 2;
      case "contactEmail":
        setError(field, !isValidEmail(val));
        return isValidEmail(val);
      case "subject":
        setError(field, val.length < 4);
        return val.length >= 4;
      case "message":
        setError(field, val.length < 10);
        return val.length >= 10;
      default:
        return true;
    }
  };

  const inputs = form.querySelectorAll("input, textarea");
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) validateField(input);
    });
  });

  const showToast = () => {
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isFormValid = true;
    inputs.forEach((input) => {
      if (!validateField(input)) isFormValid = false;
    });

    if (!isFormValid) return;

    showToast();
    form.reset();
  });
})();