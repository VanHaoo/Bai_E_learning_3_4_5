/* =========================================================
   Điều khiển chuyển Tab
   ========================================================= */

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
