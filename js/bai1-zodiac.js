/* =========================================================
   Hồ sơ thiên văn: Cung hoàng đạo + Can Chi
   ========================================================= */

const CAN = ["Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm"];
const CHI = ["Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất"];

const CON_GIAP_ICON = {
  "Tý": "🐀",
  "Sửu": "🐂",
  "Dần": "🐅",
  "Mão": "🐇",
  "Thìn": "🐉",
  "Tỵ": "🐍",
  "Ngọ": "🐎",
  "Mùi": "🐐",
  "Thân": "🐒",
  "Dậu": "🐓",
  "Tuất": "🐕",
  "Hợi": "🐖",
};

const ZODIAC_RANGES = [
  { key: "aries", name: "Bạch Dương", en: "Aries", from: [3, 21], to: [4, 19], icon: "♈" },
  { key: "taurus", name: "Kim Ngưu", en: "Taurus", from: [4, 20], to: [5, 20], icon: "♉" },
  { key: "gemini", name: "Song Tử", en: "Gemini", from: [5, 21], to: [6, 20], icon: "♊" },
  { key: "cancer", name: "Cự Giải", en: "Cancer", from: [6, 21], to: [7, 22], icon: "♋" },
  { key: "leo", name: "Sư Tử", en: "Leo", from: [7, 23], to: [8, 22], icon: "♌" },
  { key: "virgo", name: "Xử Nữ", en: "Virgo", from: [8, 23], to: [9, 22], icon: "♍" },
  { key: "libra", name: "Thiên Bình", en: "Libra", from: [9, 23], to: [10, 22], icon: "♎" },
  { key: "scorpio", name: "Thiên Yết", en: "Scorpio", from: [10, 23], to: [11, 21], icon: "♏" },
  { key: "sagittarius", name: "Nhân Mã", en: "Sagittarius", from: [11, 22], to: [12, 21], icon: "♐" },
  { key: "capricorn", name: "Ma Kết", en: "Capricorn", from: [12, 22], to: [1, 19], icon: "♑" },
  { key: "aquarius", name: "Bảo Bình", en: "Aquarius", from: [1, 20], to: [2, 18], icon: "♒" },
  { key: "pisces", name: "Song Ngư", en: "Pisces", from: [2, 19], to: [3, 20], icon: "♓" },
];

function tinhCanChi(year) {
  const canIndex = (year + 7) % 10;
  const chiIndex = (year + 9) % 12;

  return {
    can: CAN[canIndex],
    chi: CHI[chiIndex],
  };
}

function laNgayHopLe(day, month, year) {
  if (![day, month, year].every(Number.isInteger)) return false;
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1) return false;

  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function tinhCungHoangDao(day, month) {
  for (const z of ZODIAC_RANGES) {
    const [fromMonth, fromDay] = z.from;
    const [toMonth, toDay] = z.to;

    if (fromMonth === toMonth) {
      if (month === fromMonth && day >= fromDay && day <= toDay) return z;
    } else {
      if (month === fromMonth && day >= fromDay) return z;
      if (month === toMonth && day <= toDay) return z;
    }
  }

  return null;
}

function khoiTaoBai1() {
  const form = document.getElementById("zodiac-form");
  const resultBox = document.getElementById("zodiac-result");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const day = Number(document.getElementById("zodiac-day").value);
    const month = Number(document.getElementById("zodiac-month").value);
    const year = Number(document.getElementById("zodiac-year").value);

    if (!laNgayHopLe(day, month, year)) {
      alert("Ngày sinh chưa hợp lệ. Vui lòng kiểm tra lại ngày, tháng và năm.");
      return;
    }

    const { can, chi } = tinhCanChi(year);
    const zodiac = tinhCungHoangDao(day, month);

    document.getElementById("result-canchi").textContent = `${can} ${chi}`;
    document.getElementById("result-canchi-icon").textContent = CON_GIAP_ICON[chi] || "✧";

    if (zodiac) {
      document.getElementById("result-zodiac").textContent = `${zodiac.name} (${zodiac.en})`;
      document.getElementById("result-zodiac-icon").textContent = zodiac.icon;
    }

    resultBox.classList.add("show");
  });
}
