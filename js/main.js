/* NovaLang — thème clair/sombre, changement de langue, aperçu et formulaire.
   Dépend de js/translations.js (chargé avant, voir Index.html). */
(() => {
  "use strict";

  const STORAGE_KEYS = {
    lang: "novalang.lang",
    theme: "novalang.theme"
  };
  const DEFAULT_LANG = "fr";
  const TOAST_DURATION = 2800;

  const state = { lang: DEFAULT_LANG, theme: "light" };
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);
  const el = {
    html: document.documentElement,
    themeToggle: $("themeToggle"),
    sunIcon: $("sunIcon"),
    moonIcon: $("moonIcon"),
    langDropdown: $("langDropdown"),
    langTrigger: $("langTrigger"),
    currentLangCode: $("currentLangCode"),
    currentLangName: $("currentLangName"),
    langOptions: document.querySelectorAll(".lang-option"),
    nameInput: $("nameInput"),
    greetingOutput: $("greetingOutput"),
    localDate: $("localDate"),
    localNumber: $("localNumber"),
    localCurrency: $("localCurrency"),
    localDirection: $("localDirection"),
    contactForm: $("contactForm"),
    toast: $("toast"),
    toastText: $("toastText")
  };

  /* --- Stockage local (ignoré si indisponible, ex. navigation privée) --- */
  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch { /* sans effet */ }
    }
  };

  /* --- Notification --- */
  function showToast(message) {
    el.toastText.textContent = message;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), TOAST_DURATION);
  }

  /* --- Thème --- */
  function applyTheme(theme) {
    const isDark = theme === "dark";
    state.theme = theme;
    el.html.dataset.theme = theme;
    // Attribut (et non propriété) : .hidden n'existe pas sur les éléments SVG
    el.sunIcon.toggleAttribute("hidden", !isDark);
    el.moonIcon.toggleAttribute("hidden", isDark);
    storage.set(STORAGE_KEYS.theme, theme);
  }

  function detectInitialTheme() {
    const saved = storage.get(STORAGE_KEYS.theme);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  /* --- Aperçu dynamique (salutation + formats locaux) --- */
  function updatePreview() {
    const t = translations[state.lang];
    const name = el.nameInput.value.trim();

    el.greetingOutput.textContent = name
      ? t.greetingUser.replace("{name}", name)
      : t.greetingWorld;

    el.localDate.textContent = new Intl.DateTimeFormat(t.locale, { dateStyle: "medium" }).format(new Date());
    el.localNumber.textContent = new Intl.NumberFormat(t.locale).format(12485.75);
    el.localCurrency.textContent = new Intl.NumberFormat(t.locale, { style: "currency", currency: t.currency }).format(1490);
    el.localDirection.textContent = t.dir.toUpperCase();
  }

  /* --- Langue --- */
  function applyLanguage(lang, notify = false) {
    if (!translations[lang]) lang = DEFAULT_LANG;
    const t = translations[lang];
    state.lang = lang;

    el.html.lang = lang;
    el.html.dir = t.dir;
    el.currentLangCode.textContent = t.code;
    el.currentLangName.textContent = t.nativeName;

    // Textes (y compris <title>) et placeholders
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = t[node.dataset.i18n];
      if (value) node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const value = t[node.dataset.i18nPlaceholder];
      if (value) node.placeholder = value;
    });

    el.langOptions.forEach((option) => {
      const selected = option.dataset.lang === lang;
      option.classList.toggle("active", selected);
      option.setAttribute("aria-selected", String(selected));
    });

    updatePreview();
    storage.set(STORAGE_KEYS.lang, lang);
    if (notify) showToast(t["toast.langChanged"]);
  }

  function detectInitialLanguage() {
    const saved = storage.get(STORAGE_KEYS.lang);
    if (saved && translations[saved]) return saved;
    const browserLang = (navigator.language || DEFAULT_LANG).slice(0, 2).toLowerCase();
    return translations[browserLang] ? browserLang : DEFAULT_LANG;
  }

  /* --- Menu des langues --- */
  function setDropdownOpen(open) {
    el.langDropdown.classList.toggle("open", open);
    el.langTrigger.setAttribute("aria-expanded", String(open));
  }

  /* --- Événements --- */
  el.themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  el.langTrigger.addEventListener("click", (event) => {
    event.stopPropagation();
    setDropdownOpen(!el.langDropdown.classList.contains("open"));
  });

  el.langOptions.forEach((option) => {
    option.addEventListener("click", () => {
      applyLanguage(option.dataset.lang, true);
      setDropdownOpen(false);
    });
  });

  document.addEventListener("click", (event) => {
    if (!el.langDropdown.contains(event.target)) setDropdownOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setDropdownOpen(false);
  });

  el.nameInput.addEventListener("input", updatePreview);

  el.contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    el.contactForm.reset();
    showToast(translations[state.lang]["toast.sent"]);
  });

  /* --- Initialisation --- */
  applyTheme(detectInitialTheme());
  applyLanguage(detectInitialLanguage());
})();
