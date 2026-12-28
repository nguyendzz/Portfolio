# Chỉnh tên, link và nội dung trên bio

Thư mục `config` đặt cạnh `index.html` và `media/`, giúp bạn đổi **tên, tagline, email, link mạng xã hội, thẻ Elsewhere, danh sách nhạc và bảng màu** trực tiếp mà **không cần chỉnh sửa hay mã hóa lại `index.html`**.

## Cách sửa

### Trên máy tính
1. Mở file `config/profile.js` bằng Notepad / VS Code.
2. Sửa giá trị trong dấu nháy `'...'` rồi lưu lại.
3. Mở `index.html` để xem thử, hoặc push file `config/profile.js` lên GitHub.

### Trực tiếp trên GitHub
1. Mở repo trên GitHub → vào thư mục `config` → bấm `profile.js`.
2. Bấm biểu tượng cây bút (**Edit this file**).
3. Chỉnh sửa xong bấm **Commit changes**. Đợi 30–60 giây cho GitHub Pages cập nhật rồi bấm `Ctrl + F5` trên web.

## Ghi chú các mục trong `profile.js`

- **`name`, `tagline`, `location`, `website`, `email`**: thông tin hiển thị chính trên trang.
- **`images`**: đường dẫn ảnh (`./media/avatar/avatar.png` hoặc URL `https://...`). Để `''` nếu muốn dùng hình vẽ mặc định.
- **`social`**: các nút tròn mạng xã hội ở cột trái. Muốn ẩn nút nào chỉ cần đặt thành `''` (ví dụ `tiktok: ''`).
- **`featured`**: thẻ website nổi bật ở cột phải. Để `url: ''` sẽ tự lấy theo `website`.
- **`discord`**: cấu hình dự phòng cho thẻ Discord. Khi bạn dùng ID thật trong `social.discord`, tên hiển thị và avatar sẽ tự đồng bộ trực tiếp.
- **`highlightsTitle` & `highlights`**: tiêu đề và các thẻ ở mục **Elsewhere**. Giá trị `scene` hợp lệ: `'lake'`, `'city'`, `'banner'`, `'lanterns'`, `'meteors'`, `'twilight'`.
- **`colorCycleSeconds` & `accents`**: thời gian một vòng tự đổi màu (giây) và danh sách các màu nhấn.
- **`volume`, `holdSound`, `tracks`**: âm lượng mặc định (0–100), bật/tắt tiếng khi nhấn giữ mở cổng, và danh sách bài hát. Đặt `src: ''` nếu muốn dùng nhạc ambient tự tạo.

## Lưu ý

- Giữ nguyên dấu nháy `'...'`, dấu phẩy `,` và ngoặc `{}` / `[]` để tránh lỗi cú pháp.
- Không nên xóa thư mục `config/`. Nếu file `config/profile.js` không tải được, trang vẫn tự chạy bằng cấu hình mặc định bên trong `index.html`.
- Tệp `config/profile.js` được công khai cùng website — **không** ghi mật khẩu, token hoặc thông tin bí mật vào đây. (Cấu hình ghi log riêng tư vẫn được giấu kín trong `index.html` đã mã hóa.)
