/* =========================================================
   Cư trú số: Form cư trú + API tỉnh/xã
   ========================================================= */

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function taiDanhSachTinh() {
  const select = document.getElementById("residence-province");
  select.innerHTML = `<option value="">Đang tải dữ liệu...</option>`;

  try {
    const response = await fetch("https://provinces.open-api.vn/api/v2/p/");
    if (!response.ok) throw new Error("Không thể tải tỉnh/thành phố");

    const provinces = await response.json();

    select.innerHTML =
      `<option value="">Chọn tỉnh / thành phố</option>` +
      provinces
        .map((province) => `<option value="${escapeHTML(province.code)}">${escapeHTML(province.name)}</option>`)
        .join("");
  } catch (error) {
    select.innerHTML = `<option value="">Lỗi tải dữ liệu</option>`;
    console.error(error);
  }
}

function layMangXa(provinceData) {
  if (Array.isArray(provinceData.wards)) return provinceData.wards;
  if (Array.isArray(provinceData.districts)) return provinceData.districts;

  return [];
}

async function taiDanhSachXaTheoTinh(provinceCode) {
  const wardSelect = document.getElementById("residence-ward");

  wardSelect.disabled = true;
  wardSelect.innerHTML = `<option value="">Đang tải xã/phường...</option>`;

  if (!provinceCode) {
    wardSelect.innerHTML = `<option value="">Chọn tỉnh trước</option>`;
    return;
  }

  try {
    const response = await fetch(`https://provinces.open-api.vn/api/v2/p/${provinceCode}?depth=2`);
    if (!response.ok) throw new Error("Không thể tải xã/phường");

    const provinceData = await response.json();
    const wards = layMangXa(provinceData);

    if (wards.length === 0) {
      wardSelect.innerHTML = `<option value="">Không có dữ liệu xã/phường</option>`;
      return;
    }

    wardSelect.innerHTML =
      `<option value="">Chọn xã / phường</option>` +
      wards
        .map((ward) => `<option value="${escapeHTML(ward.code)}">${escapeHTML(ward.name)}</option>`)
        .join("");

    wardSelect.disabled = false;
  } catch (error) {
    wardSelect.innerHTML = `<option value="">Lỗi tải dữ liệu</option>`;
    console.error(error);
  }
}

function khoiTaoBai3() {
  const form = document.getElementById("residence-form");
  const summaryBox = document.getElementById("residence-summary");
  const provinceSelect = document.getElementById("residence-province");
  const wardSelect = document.getElementById("residence-ward");

  taiDanhSachTinh();

  provinceSelect.addEventListener("change", function () {
    summaryBox.classList.remove("show");
    taiDanhSachXaTheoTinh(this.value);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const hoTen = document.getElementById("residence-name").value.trim();
    const cccd = document.getElementById("residence-id").value.trim();
    const diaChiChiTiet = document.getElementById("residence-detail").value.trim();
    const provinceName = provinceSelect.options[provinceSelect.selectedIndex]?.text || "";
    const wardName = wardSelect.options[wardSelect.selectedIndex]?.text || "";

    if (!hoTen || !cccd || !provinceSelect.value || !wardSelect.value) {
      alert("Vui lòng nhập đầy đủ thông tin cá nhân và địa chỉ cư trú.");
      return;
    }

    if (!/^\d{9}$|^\d{12}$/.test(cccd)) {
      alert("CCCD/CMND nên gồm 9 hoặc 12 chữ số.");
      return;
    }

    const diaChiDayDu = `${diaChiChiTiet ? diaChiChiTiet + ", " : ""}${wardName}, ${provinceName}`;

    summaryBox.innerHTML = `
      <strong>Đã ghi nhận thông tin cư trú</strong><br />
      Công dân: ${escapeHTML(hoTen)}<br />
      CCCD/CMND: ${escapeHTML(cccd)}<br />
      Địa chỉ: ${escapeHTML(diaChiDayDu)}
    `;

    summaryBox.classList.add("show");
  });
}
