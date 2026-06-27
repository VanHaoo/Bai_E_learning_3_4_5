/* =========================================================
   Thời tiết hôm nay: OpenWeatherMap API
   ========================================================= */

const WEATHER_KEY_STORAGE = "lifehub_openweather_api_key";

function khoiTaoBai4() {
  const form = document.getElementById("weather-form");
  const resultBox = document.getElementById("weather-result");
  const errorBox = document.getElementById("weather-error");
  const btn = document.getElementById("weather-btn");
  const apiKeyInput = document.getElementById("weather-apikey");

  apiKeyInput.value = localStorage.getItem(WEATHER_KEY_STORAGE) || "";

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const city = document.getElementById("weather-city").value.trim();
    const apiKey = apiKeyInput.value.trim();

    errorBox.classList.remove("show");
    resultBox.classList.remove("show");

    if (!city) {
      hienThiLoi("Vui lòng nhập tên thành phố.");
      return;
    }

    if (!apiKey) {
      hienThiLoi("Vui lòng nhập API Key OpenWeatherMap.");
      return;
    }

    localStorage.setItem(WEATHER_KEY_STORAGE, apiKey);

    btn.disabled = true;
    btn.textContent = "Đang tải...";

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&lang=vi&appid=${apiKey}`;

      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 404) throw new Error("Không tìm thấy thành phố này.");
        if (response.status === 401) throw new Error("API Key không hợp lệ hoặc chưa được kích hoạt.");
        throw new Error("Lỗi khi gọi API thời tiết, mã lỗi " + response.status + ".");
      }

      const data = await response.json();
      hienThiKetQua(data);
    } catch (error) {
      if (error instanceof TypeError) {
        hienThiLoi("Không thể kết nối mạng. Vui lòng thử lại sau.");
      } else {
        hienThiLoi(error.message);
      }
    } finally {
      btn.disabled = false;
      btn.textContent = "Xem thời tiết";
    }
  });

  function hienThiLoi(message) {
    errorBox.textContent = message;
    errorBox.classList.add("show");
  }

  function hienThiKetQua(data) {
    const country = data.sys?.country ? `, ${data.sys.country}` : "";
    const description = data.weather?.[0]?.description || "Không có mô tả";

    document.getElementById("weather-city-name").textContent = `${data.name}${country}`;
    document.getElementById("weather-temp-value").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("weather-desc").textContent = description;
    document.getElementById("weather-humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("weather-wind").textContent = `${data.wind.speed} m/s`;
    document.getElementById("weather-feels").textContent = `${Math.round(data.main.feels_like)}°C`;

    resultBox.classList.add("show");
  }
}
