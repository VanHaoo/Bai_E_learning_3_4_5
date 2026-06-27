/* =========================================================
   Điều khiển giao diện: Tab + Dark/Light mode
   ========================================================= */

const TAB_KEYS = ["zodiac", "users", "residence", "weather"];
const THEME_STORAGE_KEY = "lifehub_theme";

function moTab(tabKey, updateHash = true) {
  if (!TAB_KEYS.includes(tabKey)) tabKey = "zodiac";

  document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
  document.querySelectorAll(".menu-item").forEach((button) => button.classList.remove("active"));

  document.getElementById(`panel-${tabKey}`)?.classList.add("active");
  document.querySelector(`.menu-item[data-tab="${tabKey}"]`)?.classList.add("active");

  if (updateHash) {
    history.replaceState(null, "", `#${tabKey}`);
  }

  if (tabKey === "users") {
    const grid = document.getElementById("user-grid");

    if (grid && !grid.dataset.loaded) {
      grid.dataset.loaded = "1";
      taiDanhSachNguoiDung();
    }
  }
}

function khoiTaoTabs() {
  document.querySelectorAll(".menu-item").forEach((button) => {
    button.addEventListener("click", () => moTab(button.dataset.tab));
  });

  const tabTuHash = location.hash.replace("#", "");
  moTab(tabTuHash || "zodiac", false);
}

function capNhatNutTheme(theme) {
  const icon = document.getElementById("theme-icon");
  const label = document.getElementById("theme-label");

  if (theme === "dark") {
    icon.textContent = "☾";
    label.textContent = "Tối";
  } else {
    icon.textContent = "☀";
    label.textContent = "Sáng";
  }
}

function datTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  capNhatNutTheme(theme);
}

function khoiTaoTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const defaultTheme = savedTheme || (systemDark ? "dark" : "light");

  datTheme(defaultTheme);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    datTheme(currentTheme === "dark" ? "light" : "dark");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  khoiTaoTheme();
  khoiTaoBai1();
  khoiTaoBai2();
  khoiTaoBai3();
  khoiTaoBai4();
  khoiTaoTabs();
});
