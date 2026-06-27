# Bài tập E-learning 03 + 04 + 05 — Lập trình Web

Bài tập tổng hợp 4 ứng dụng JavaScript, gộp chung vào **một giao diện duy nhất** dạng tab để giảng viên dễ chấm điểm.

**Sinh viên thực hiện:** Nguyễn Văn Hào — ngành Hệ thống thông tin quản lý (Management Information Systems)

## 🔗 Demo trực tiếp

> Thêm link GitHub Pages của bạn vào đây sau khi deploy, ví dụ:
> `https://<username>.github.io/<repo-name>/`

## 📋 Nội dung bài tập

### Bài 1 — Khám phá vận mệnh (Cung hoàng đạo + Can Chi)
Nhập Ngày / Tháng / Năm sinh, hệ thống tính toán:
- **Thiên Can – Địa Chi** của năm sinh theo lịch Âm (ví dụ: `1989` → `Kỷ Tỵ`)
- **Cung hoàng đạo** phương Tây dựa trên ngày/tháng sinh (ví dụ: `20/05` → `Kim Ngưu`)
- Hiển thị icon minh họa tương ứng cho cả hai

### Bài 2 — Danh bạ người dùng ngẫu nhiên (Random User Gallery)
- Gọi API [randomuser.me](https://randomuser.me/api/?results=10) lấy 10 người dùng ngẫu nhiên
- Hiển thị dạng lưới (grid): ảnh đại diện, tên, email, quốc gia
- Kỹ thuật trọng tâm: **template literals** để đổ dữ liệu từ mảng JSON vào HTML động

### Bài 3 — Đăng ký thông tin cư trú
- Form đăng ký thông tin cá nhân (họ tên, CCCD, địa chỉ chi tiết)
- Dropdown **Tỉnh/Thành phố** lấy từ [provinces.open-api.vn](https://provinces.open-api.vn/) (API v2, theo đơn vị hành chính sau sáp nhập 07/2025)
- Sau khi chọn Tỉnh, dropdown **Xã/Phường** tự động tải theo tỉnh đã chọn

### Bài 4 — Mini Weather App
- Nhập tên thành phố (ví dụ: `Hanoi`, `Tokyo`) → bấm "Xem thời tiết"
- Gọi [OpenWeatherMap API](https://openweathermap.org/api) bằng `fetch()` + `async/await`
- Hiển thị nhiệt độ, độ ẩm, cảm giác như, tốc độ gió
- Xử lý lỗi đầy đủ bằng `try...catch`: sai tên thành phố, API key không hợp lệ, mất kết nối mạng

## 🛠️ Công nghệ sử dụng

- HTML5, CSS3 (CSS Variables, Flexbox, Grid)
- JavaScript thuần (Vanilla JS) — `fetch`, `async/await`, template literals
- Không dùng framework hay thư viện ngoài

## 📁 Cấu trúc thư mục

```
elearning345/
├── index.html              # Khung giao diện chính, 4 panel dạng tab
├── css/
│   └── style.css           # Toàn bộ style, theme tối + CSS Variables
└── js/
    ├── bai1-zodiac.js       # Logic Can Chi + Cung hoàng đạo
    ├── bai2-users.js        # Random User Gallery
    ├── bai3-residence.js    # Form cư trú + API tỉnh/xã
    ├── bai4-weather.js      # Mini Weather App
    └── main.js              # Điều khiển chuyển tab
```

## 🚀 Cách chạy

### Cách 1: Mở trực tiếp
Mở file `index.html` bằng trình duyệt (double-click hoặc kéo thả vào trình duyệt).

### Cách 2: Dùng Live Server (khuyến nghị)
Nếu dùng VS Code, cài extension **Live Server**, sau đó chuột phải vào `index.html` → **Open with Live Server**.

### Cách 3: Python HTTP Server
```bash
cd elearning345
python3 -m http.server 8000
```
Sau đó mở `http://localhost:8000` trên trình duyệt.

## ⚙️ Cấu hình cần thiết — Bài 4 (Weather App)

Bài 4 cần **API Key OpenWeatherMap** để hoạt động:

1. Đăng ký miễn phí tại [openweathermap.org/api](https://openweathermap.org/api)
2. Sau khi xác nhận email, vào mục **API keys** để lấy key
3. Dán key vào ô **"API Key OpenWeatherMap"** ngay trong tab Bài 4 trên giao diện web

> **Lưu ý:** Key mới tạo cần khoảng 10–15 phút để kích hoạt. Nếu gặp lỗi `401 Unauthorized` ngay sau khi tạo key, vui lòng đợi và thử lại.

## 📝 Công thức tính Can Chi

```javascript
const CAN = ["Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm"];
const CHI = ["Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất"];

function tinhCanChi(year) {
  const canIndex = (year + 7) % 10;
  const chiIndex = (year + 9) % 12;
  return { can: CAN[canIndex], chi: CHI[chiIndex] };
}
// Ví dụ: tinhCanChi(1989) → { can: "Kỷ", chi: "Tỵ" }
```

## 📄 License

Bài tập học thuật — sử dụng cho mục đích học tập, môn Lập trình Web.
