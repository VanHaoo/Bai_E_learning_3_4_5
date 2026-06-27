/* =========================================================
   Bài 3: Đăng ký thông tin cư trú
   API: https://provinces.open-api.vn/api/v2/p/ (sau sáp nhập 07/2025)
   Cấu trúc v2: Tỉnh -> Xã (2 cấp, không còn Huyện như v1)
   ========================================================= */

async function taiDanhSachTinh() {
  const select = document.getElementById("residence-province");
  select.innerHTML = `<option value="">-- Đang tải danh sách tỉnh/thành --</option>`;

  try {
    const res = await fetch("https://provinces.open-api.vn/api/v2/p/");
    if (!res.ok) throw new Error("Không thể tải danh sách tỉnh/thành");

    const provinces = await res.json();

    select.innerHTML =
      `<option value="">-- Chọn tỉnh / thành phố --</option>` +
      provinces
        .map((p) => `<option value="${p.code}">${p.name}</option>`)
        .join("");
  } catch (err) {
    select.innerHTML = `<option value="">Lỗi tải dữ liệu tỉnh/thành</option>`;
    console.error(err);
  }
}

// Lấy mảng xã từ object tỉnh, bất kể API trả về field "wards" hay "districts"
function layMangXa(provinceData) {
  if (Array.isArray(provinceData.wards)) return provinceData.wards;
  if (Array.isArray(provinceData.districts)) return provinceData.districts;
  return [];
}

async function taiDanhSachXaTheoTinh(provinceCode) {
  const wardSelect = document.getElementById("residence-ward");
  wardSelect.disabled = true;
  wardSelect.innerHTML = `<option value="">-- Đang tải danh sách xã --</option>`;

  if (!provinceCode) {
    wardSelect.innerHTML = `<option value="">-- Chọn tỉnh trước --</option>`;
    return;
  }

  try {
    const res = await fetch(`https://provinces.open-api.vn/api/v2/p/${provinceCode}?depth=2`);
    if (!res.ok) throw new Error("Không thể tải danh sách xã");

    const provinceData = await res.json();
    const wards = layMangXa(provinceData);

    if (wards.length === 0) {
      wardSelect.innerHTML = `<option value="">Không có dữ liệu xã cho tỉnh này</option>`;
      return;
    }

    wardSelect.innerHTML =
      `<option value="">-- Chọn xã / phường --</option>` +
      wards.map((w) => `<option value="${w.code}">${w.name}</option>`).join("");
    wardSelect.disabled = false;
  } catch (err) {
    wardSelect.innerHTML = `<option value="">Lỗi tải dữ liệu xã</option>`;
    console.error(err);
  }
}

function khoiTaoBai3() {
  const form = document.getElementById("residence-form");
  const summaryBox = document.getElementById("residence-summary");
  const provinceSelect = document.getElementById("residence-province");
  const wardSelect = document.getElementById("residence-ward");

  taiDanhSachTinh();

  provinceSelect.addEventListener("change", function () {
    taiDanhSachXaTheoTinh(this.value);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const hoTen = document.getElementById("residence-name").value.trim();
    const cccd = document.getElementById("residence-id").value.trim();
    const provinceName = provinceSelect.options[provinceSelect.selectedIndex]?.text;
    const wardName = wardSelect.options[wardSelect.selectedIndex]?.text;
    const diaChiChiTiet = document.getElementById("residence-detail").value.trim();

    if (!hoTen || !cccd || !provinceSelect.value || !wardSelect.value) {
      alert("Vui lòng nhập đầy đủ Họ tên, CCCD và chọn Tỉnh/Thành phố + Xã/Phường.");
      return;
    }

    summaryBox.innerHTML = `
      Đã ghi nhận đăng ký cư trú cho <strong>${hoTen}</strong> (CCCD: ${cccd})<br/>
      Nơi cư trú: <strong>${diaChiChiTiet ? diaChiChiTiet + ", " : ""}${wardName}, ${provinceName}</strong>
    `;
    summaryBox.classList.add("show");
  });
}
