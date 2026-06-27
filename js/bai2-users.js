/* =========================================================
   Bài 2: Danh bạ người dùng ngẫu nhiên (Random User Gallery)
   ========================================================= */

async function taiDanhSachNguoiDung() {
  const grid = document.getElementById("user-grid");
  const btn = document.getElementById("user-reload-btn");

  grid.innerHTML = Array(10)
    .fill('<div class="skeleton"></div>')
    .join("");
  btn.disabled = true;

  try {
    const res = await fetch("https://randomuser.me/api/?results=10");
    if (!res.ok) throw new Error("Lỗi khi gọi API");

    const data = await res.json();

    grid.innerHTML = data.results
      .map((user) => {
        const fullName = `${user.name.first} ${user.name.last}`;
        return `
          <div class="user-card">
            <img src="${user.picture.medium}" alt="${fullName}" />
            <h3>${fullName}</h3>
            <p>${user.email}</p>
            <span class="country-tag">${user.location.country}</span>
          </div>
        `;
      })
      .join("");
  } catch (err) {
    grid.innerHTML = `<div class="error-msg show" style="grid-column: 1 / -1;">Không tải được danh sách người dùng: ${err.message}</div>`;
  } finally {
    btn.disabled = false;
  }
}

function khoiTaoBai2() {
  document.getElementById("user-reload-btn").addEventListener("click", taiDanhSachNguoiDung);
  // Tự tải lần đầu khi mở tab
}
