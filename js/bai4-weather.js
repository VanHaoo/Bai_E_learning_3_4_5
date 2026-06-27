/* =========================================================
   Bài 4: Mini Weather App (Async/Await + Fetch API)
   API: OpenWeatherMap - người dùng tự điền API key
   ========================================================= */

function khoiTaoBai4() {
  const form = document.getElementById("weather-form");
  const resultBox = document.getElementById("weather-result");
  const errorBox = document.getElementById("weather-error");
  const btn = document.getElementById("weather-btn");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const city = document.getElementById("weather-city").value.trim();
    const apiKey = document.getElementById("weather-apikey").value.trim();

    errorBox.classList.remove("show");
    resultBox.classList.remove("show");

    if (!city) {
      hienThiLoi("Vui lòng nhập tên thành phố.");
      return;
    }
    if (!apiKey) {
      hienThiLoi("Vui lòng nhập API Key của OpenWeatherMap (xem ô bên dưới).");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Đang tải...";

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&lang=vi&appid=${apiKey}`;

      const res = await fetch(url);

      if (!res.ok) {
        if (res.status === 404) throw new Error("Không tìm thấy thành phố này. Vui lòng kiểm tra lại tên.");
        if (res.status === 401) throw new Error("API Key không hợp lệ hoặc chưa được kích hoạt.");
        throw new Error("Lỗi khi gọi API thời tiết (mã lỗi " + res.status + ").");
      }

      const data = await res.json();
      hienThiKetQua(data);
    } catch (err) {
      // Bắt cả lỗi mất mạng (TypeError: Failed to fetch) và lỗi đã throw ở trên
      if (err instanceof TypeError) {
        hienThiLoi("Mất kết nối mạng. Vui lòng kiểm tra Internet và thử lại.");
      } else {
        hienThiLoi(err.message);
      }
    } finally {
      btn.disabled = false;
      btn.textContent = "Xem thời tiết";
    }
  });

  function hienThiLoi(msg) {
    errorBox.textContent = msg;
    errorBox.classList.add("show");
  }

  function hienThiKetQua(data) {
    document.getElementById("weather-city-name").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("weather-temp-value").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("weather-desc").textContent = data.weather[0]?.description || "";
    document.getElementById("weather-humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("weather-wind").textContent = `${data.wind.speed} m/s`;
    document.getElementById("weather-feels").textContent = `${Math.round(data.main.feels_like)}°C`;
    resultBox.classList.add("show");
  }
}
