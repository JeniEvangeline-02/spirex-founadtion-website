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

  // Registration Form Logic
  const form = document.getElementById("registerForm");
  const uploadArea = document.getElementById("uploadArea");
  const resumeInput = document.getElementById("resumeInput");
  const filePreview = document.getElementById("filePreview");
  const fileNameEl = document.getElementById("fileName");
  const removeFileBtn = document.getElementById("removeFile");
  const fileError = document.getElementById("fileError");

  const confirmModal = document.getElementById("confirmModal");
  const refIdEl = document.getElementById("refId");
  const closeModalBtn = document.getElementById("closeModal");

  let selectedFile = null;
  const MAX_SIZE_BYTES = 5 * 1024 * 1024;
  const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

  const setError = (field, hasError) => {
    const group = field.closest(".form-group");
    if (!group) return;
    group.classList.toggle("has-error", hasError);
    field.classList.toggle("invalid", hasError);
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = (phone) => /^[+]?[\d\s\-()]{7,20}$/.test(phone);
  const isValidUrl = (url) => {
    try {
      const parsed = new URL(url);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  };

  const handleFile = (file) => {
    const group = uploadArea.closest(".form-group");
    if (!file) {
      selectedFile = null;
      filePreview.classList.remove("show");
      return;
    }

    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

    if (!validExt || file.size > MAX_SIZE_BYTES) {
      selectedFile = null;
      filePreview.classList.remove("show");
      fileError.textContent = "Invalid file. Please upload a PDF, DOC, or DOCX under 5MB.";
      group.classList.add("has-error");
      return;
    }

    selectedFile = file;
    const sizeKB = (file.size / 1024).toFixed(1);
    fileNameEl.textContent = `${file.name} (${sizeKB} KB)`;
    filePreview.classList.add("show");
    group.classList.remove("has-error");
  };

  uploadArea.addEventListener("click", () => resumeInput.click());
  resumeInput.addEventListener("change", (e) => handleFile(e.target.files[0]));

  uploadArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadArea.classList.add("dragover");
  });

  uploadArea.addEventListener("dragleave", () => uploadArea.classList.remove("dragover"));

  uploadArea.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadArea.classList.remove("dragover");
    handleFile(e.dataTransfer.files[0]);
  });

  removeFileBtn.addEventListener("click", () => {
    selectedFile = null;
    resumeInput.value = "";
    filePreview.classList.remove("show");
  });

  const validateField = (field) => {
    const val = field.value.trim();
    switch (field.id) {
      case "fullName":
        setError(field, val.length < 3);
        return val.length >= 3;
      case "regEmail":
        setError(field, !isValidEmail(val));
        return isValidEmail(val);
      case "phone":
        setError(field, !isValidPhone(val));
        return isValidPhone(val);
      case "experience":
        setError(field, val === "");
        return val !== "";
      case "course":
        setError(field, val.length < 2);
        return val.length >= 2;
      case "portfolio":
        setError(field, !isValidUrl(val));
        return isValidUrl(val);
      case "motivation":
        setError(field, val.length < 20);
        return val.length >= 20;
      default:
        return true;
    }
  };

  const inputs = form.querySelectorAll("input:not([type='file']), select, textarea");
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) validateField(input);
    });
    input.addEventListener("change", () => validateField(input));
  });

  const generateRefId = () => `SPIREX-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isFormValid = true;
    inputs.forEach((input) => {
      if (!validateField(input)) isFormValid = false;
    });

    const uploadGroup = uploadArea.closest(".form-group");
    if (!selectedFile) {
      fileError.textContent = "Please upload your resume (PDF, DOC, or DOCX under 5MB).";
      uploadGroup.classList.add("has-error");
      isFormValid = false;
    } else {
      uploadGroup.classList.remove("has-error");
    }

    if (!isFormValid) return;

    refIdEl.textContent = generateRefId();
    confirmModal.classList.add("show");
    form.reset();
    selectedFile = null;
    filePreview.classList.remove("show");
  });

  closeModalBtn.addEventListener("click", () => confirmModal.classList.remove("show"));
  confirmModal.addEventListener("click", (e) => {
    if (e.target === confirmModal) confirmModal.classList.remove("show");
  });
})();