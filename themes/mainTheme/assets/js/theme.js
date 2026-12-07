
(() => {
  const themeSelect = document.getElementById("theme-select");
  const themeSelectButton = document.getElementById("theme-select-button");
  const root = document.documentElement;
  const THEME_COOKIE = "page-theme";
  const COLOR_COOKIE = "page-color";
  const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function getCookie(name) {
    const prefix = `${name}=`;
    const cookie = document.cookie
      .split(";")
      .map((entry) => entry.trim())
      .find((entry) => entry.startsWith(prefix));

    return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : null;
  }

  function setCookie(name, value) {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
  }

  function restoreTheme() {
    try {
      const savedTheme = getCookie(THEME_COOKIE);
      const savedColor = getCookie(COLOR_COOKIE);
      const savedOption = Array.from(themeSelect.options).find(
        (option) => option.dataset.theme === savedTheme && option.dataset.color === savedColor
      );

      if (savedOption) {
        savedOption.selected = true;
        return;
      }
    } catch {}

    try {
      const previousSelection = localStorage.getItem("niugnep-blog-theme-selection");
      if (previousSelection) themeSelect.value = previousSelection;
      if (themeSelect.selectedIndex < 0) themeSelect.selectedIndex = 0;
    } catch {}
  }

  function syncSelectFromData() {
    const { theme, color } = document.documentElement.dataset;

    // 尋找 data-theme 和 data-color 都符合的 <option>
    const matchedOption = Array.from(themeSelect.options).find(
      (opt) => opt.dataset.theme === theme && opt.dataset.color === color
    );

    if (matchedOption) {
      matchedOption.selected = true;
    }
  }

  function syncThemeButtonEmoji() {
    const emoji = themeSelect.selectedOptions[0]?.dataset.emoji;
    if (emoji) themeSelectButton.textContent = emoji;
  }

  function applyTheme() {
    const selectedOption = themeSelect.selectedOptions[0];
    syncThemeButtonEmoji();
    const theme = selectedOption.dataset.theme;
    const colorPreference = selectedOption.dataset.color;
    let color = colorPreference;
    switch (color) {
      case "motor":
        syncSelectFromData();
        window.location.href = "https://lami.lemigame.com/zh-TW";
        return;
      case "slopped":
        alert("這個主題 bug 一堆，建議等下就換掉。祝你玩得愉快:)");
        break;
      default:
        break;
    }

    if (colorPreference === "system") {
      color = media.matches ? "mocha" : "latte";
    }

    root.setAttribute("data-theme", theme);
    root.setAttribute("data-color", color);
    setCookie(THEME_COOKIE, theme);
    setCookie(COLOR_COOKIE, colorPreference);
  }

  restoreTheme();
  applyTheme();

  themeSelect.addEventListener("change", applyTheme);

  themeSelectButton.addEventListener("click", () => {
    if (typeof themeSelect.showPicker === "function") {
      try {
        themeSelect.showPicker();
        return;
      } catch {}
    }

    themeSelect.focus();
    themeSelect.click();
  });

  media.addEventListener("change", () => {
    if (themeSelect.selectedOptions[0].dataset.color === "system") {
      applyTheme();
    }
  });
})();
