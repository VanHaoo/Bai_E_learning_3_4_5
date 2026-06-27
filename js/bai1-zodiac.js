/* =========================================================
   Bài 1: Cung hoàng đạo + Can Chi
   ========================================================= */

const CAN = ["Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm"];
const CHI = ["Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất"];

// Con giáp tương ứng theo Chi (dùng để chọn icon minh họa)
const CON_GIAP_ICON = {
  "Tý": "🐀", "Sửu": "🐂", "Dần": "🐅", "Mão": "🐇", "Thìn": "🐉", "Tỵ": "🐍",
  "Ngọ": "🐎", "Mùi": "🐐", "Thân": "🐒", "Dậu": "🐓", "Tuất": "🐕", "Hợi": "🐖"
};

const ZODIAC_RANGES = [
  { name: "Bạch Dương", en: "Aries", from: [3, 21], to: [4, 19], icon: "♈" },
  { name: "Kim Ngưu", en: "Taurus", from: [4, 20], to: [5, 20], icon: "♉" },
  { name: "Song Tử", en: "Gemini", from: [5, 21], to: [6, 20], icon: "♊" },
  { name: "Cự Giải", en: "Cancer", from: [6, 21], to: [7, 22], icon: "♋" },
  { name: "Sư Tử", en: "Leo", from: [7, 23], to: [8, 22], icon: "♌" },
  { name: "Xử Nữ", en: "Virgo", from: [8, 23], to: [9, 22], icon: "♍" },
  { name: "Thiên Bình", en: "Libra", from: [9, 23], to: [10, 22], icon: "♎" },
  { name: "Thiên Yết", en: "Scorpio", from: [10, 23], to: [11, 21], icon: "♏" },
  { name: "Nhân Mã", en: "Sagittarius", from: [11, 22], to: [12, 21], icon: "♐" },
  { name: "Ma Kết", en: "Capricorn", from: [12, 22], to: [1, 19], icon: "♑" },
  { name: "Bảo Bình", en: "Aquarius", from: [1, 20], to: [2, 18], icon: "♒" },
  { name: "Song Ngư", en: "Pisces", from: [2, 19], to: [3, 20], icon: "♓" },
];

function tinhCanChi(year) {
  // Offset được hiệu chỉnh để 1989 -> Kỷ Tỵ
  const canIndex = (year + 7) % 10;
  const chiIndex = (year + 9) % 12;
  return { can: CAN[canIndex], chi: CHI[chiIndex] };
}

function tinhCungHoangDao(day, month) {
  for (const z of ZODIAC_RANGES) {
    const [fromMonth, fromDay] = z.from;
    const [toMonth, toDay] = z.to;

    if (fromMonth === toMonth) {
      if (month === fromMonth && day >= fromDay && day <= toDay) return z;
    } else {
      // Khoảng vắt qua giao 2 tháng (ví dụ Ma Kết 22/12 - 19/01)
      if (month === fromMonth && day >= fromDay) return z;
      if (month === toMonth && day <= toDay) return z;
    }
  }
  return null;
}

function khoiTaoBai1() {
  const form = document.getElementById("zodiac-form");
  const resultBox = document.getElementById("zodiac-result");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const day = parseInt(document.getElementById("zodiac-day").value, 10);
    const month = parseInt(document.getElementById("zodiac-month").value, 10);
    const year = parseInt(document.getElementById("zodiac-year").value, 10);

    if (!day || !month || !year || year < 1900 || year > 2100) {
      alert("Vui lòng nhập đầy đủ và đúng định dạng Ngày / Tháng / Năm sinh.");
      return;
    }

    const { can, chi } = tinhCanChi(year);
    const cung = tinhCungHoangDao(day, month);

    document.getElementById("result-canchi").textContent = `${can} ${chi}`;
    document.getElementById("result-canchi-icon").textContent = CON_GIAP_ICON[chi] || "🐾";

    if (cung) {
      document.getElementById("result-zodiac").textContent = `${cung.name} (${cung.en})`;
      document.getElementById("result-zodiac-icon").textContent = cung.icon;
    } else {
      document.getElementById("result-zodiac").textContent = "Không xác định";
      document.getElementById("result-zodiac-icon").textContent = "❓";
    }

    resultBox.classList.add("show");
  });
}
