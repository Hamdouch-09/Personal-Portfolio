(function () {
  "use strict";

  var SUPPORTED_LANGS = ["ar", "fr", "en"];
  var RTL_LANGS = ["ar"];
  var LANG_KEY = "hamdouch-lang";
  var THEME_KEY = "hamdouch-theme";

  var root = document.documentElement;
  var themeButton = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-label");
  var langButtons = document.querySelectorAll("[data-lang]");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  var state = { lang: "en", theme: "light" };

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* Storage unavailable (private mode, blocked): the choice simply is not remembered. */
    }
  }

  function detectBrowserLanguage() {
    var list =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "en"];

    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED_LANGS.indexOf(code) !== -1) {
        return code;
      }
    }
    return "en";
  }

  function getDictionary(lang) {
    return (window.HAMDOUCH_LOCALES && window.HAMDOUCH_LOCALES[lang]) || null;
  }

  function renderThemeLabel() {
    var dict = getDictionary(state.lang);
    if (!dict || !themeLabel) {
      return;
    }
    themeLabel.textContent =
      state.theme === "dark" ? dict.themeToLight : dict.themeToDark;
  }

  function setLanguage(lang, persist) {
    var dict = getDictionary(lang);
    if (!dict) {
      return;
    }

    state.lang = lang;
    root.lang = lang;
    root.dir = RTL_LANGS.indexOf(lang) !== -1 ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", dict.metaDescription);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n")];
      if (value !== undefined) {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n-aria")];
      if (value !== undefined) {
        el.setAttribute("aria-label", value);
      }
    });

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", String(active));
      btn.classList.toggle("is-active", active);
    });

    renderThemeLabel();

    if (persist) {
      writeStorage(LANG_KEY, lang);
    }
  }

  function setTheme(theme) {
    state.theme = theme;
    root.setAttribute("data-theme", theme);
    renderThemeLabel();
  }

  /* Events */
  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"), true);
    });
  });

  themeButton.addEventListener("click", function () {
    var next = state.theme === "dark" ? "light" : "dark";
    setTheme(next);
    writeStorage(THEME_KEY, next);
  });

  function onSystemThemeChange(event) {
    if (!readStorage(THEME_KEY)) {
      setTheme(event.matches ? "dark" : "light");
    }
  }

  if (darkQuery.addEventListener) {
    darkQuery.addEventListener("change", onSystemThemeChange);
  } else if (darkQuery.addListener) {
    darkQuery.addListener(onSystemThemeChange);
  }

  /* Initial state */
  var savedLang = readStorage(LANG_KEY);
  setLanguage(
    SUPPORTED_LANGS.indexOf(savedLang) !== -1
      ? savedLang
      : detectBrowserLanguage(),
    false,
  );

  var savedTheme = readStorage(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    setTheme(savedTheme);
  } else {
    setTheme(darkQuery.matches ? "dark" : "light");
  }
})();
