/* =========================================================
   Điều khiển chuyển Tab
   ========================================================= */

const TAB_THEMES = {
  zodiac: { theme: "--theme-zodiac", soft: "--theme-zodiac-soft" },
  users: { theme: "--theme-users", soft: "--theme-users-soft" },
  residence: { theme: "--theme-residence", soft: "--theme-residence-soft" },
  weather: { theme: "--theme-weather", soft: "--theme-weather-soft" },
};

function doiThemeMau(tabKey) {
  const conf = TAB_THEMES[tabKey];
  if (!conf) return;
  const root = document.documentElement;
  const themeValue = getComputedStyle(root).getPropertyValue(conf.theme).trim();
  const softValue = getComputedStyle(root).getPropertyValue(conf.soft).trim();
  root.style.setProperty("--theme", themeValue);
  root.style.setProperty("--theme-soft", softValue);
}

function khoiTaoTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;

      tabButtons.forEach((b) => b.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(`panel-${target}`).classList.add("active");
      doiThemeMau(target);

      // Tự tải danh sách user khi mở tab lần đầu
      if (target === "users" && !document.getElementById("user-grid").dataset.loaded) {
        document.getElementById("user-grid").dataset.loaded = "1";
        taiDanhSachNguoiDung();
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  khoiTaoTabs();
  khoiTaoBai1();
  khoiTaoBai2();
  khoiTaoBai3();
  khoiTaoBai4();
});
