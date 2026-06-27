/* =========================================================
   Cộng đồng ngẫu nhiên: Random User Gallery
   ========================================================= */

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function taiDanhSachNguoiDung() {
  const grid = document.getElementById("user-grid");
  const btn = document.getElementById("user-reload-btn");

  grid.innerHTML = Array(8)
    .fill('<div class="skeleton"></div>')
    .join("");

  btn.disabled = true;
  btn.textContent = "Đang tải...";

  try {
    const response = await fetch("https://randomuser.me/api/?results=10");
    if (!response.ok) throw new Error("API phản hồi lỗi");

    const data = await response.json();
    const users = Array.isArray(data.results) ? data.results : [];

    if (users.length === 0) {
      throw new Error("Không có dữ liệu người dùng");
    }

    grid.innerHTML = users
      .map((user) => {
        const fullName = `${user.name?.first || ""} ${user.name?.last || ""}`.trim();
        const avatar = user.picture?.medium || "";
        const email = user.email || "Chưa có email";
        const country = user.location?.country || "Không rõ quốc gia";

        return `
          <article class="user-card">
            <img src="${escapeHTML(avatar)}" alt="${escapeHTML(fullName)}" />
            <h3>${escapeHTML(fullName || "Người dùng ẩn danh")}</h3>
            <p>${escapeHTML(email)}</p>
            <span class="country-tag">${escapeHTML(country)}</span>
          </article>
        `;
      })
      .join("");
  } catch (error) {
    grid.innerHTML = `
      <div class="empty-state">
        Không tải được danh sách người dùng. Kiểm tra Internet rồi thử lại.
      </div>
    `;
    console.error(error);
  } finally {
    btn.disabled = false;
    btn.textContent = "Làm mới danh sách";
  }
}

function khoiTaoBai2() {
  document.getElementById("user-reload-btn").addEventListener("click", taiDanhSachNguoiDung);
}
