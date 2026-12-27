# Đổi avatar và nhạc

Giữ nguyên tên tệp dưới đây để đổi nội dung mà không cần sửa HTML. Đặt thư mục `media` bên cạnh `index.html`.

| Tệp | Dùng cho |
| --- | --- |
| `avatar/avatar.png` | Ảnh đại diện ở phần tên và thẻ Discord. Nên dùng ảnh PNG vuông từ 512 × 512 px, chủ thể ở giữa. |
| `music/01.mp3` | Bài đầu tiên khi vào trang — Midnight Bloom |
| `music/02.mp3` | Silver Lake |
| `music/03.mp3` | When the Last Petal Falls |
| `hold.mp3` | Âm thanh dự phòng khi giữ mở cổng trên trình duyệt không hỗ trợ Web Audio. |

1. Ghi đè tệp muốn đổi bằng ảnh PNG hoặc bản MP3 mà bạn có quyền chia sẻ. Kiểm tra đúng định dạng và tên tệp, kể cả chữ hoa, chữ thường.
2. Mở `index.html` để nghe hoặc xem thử. Để đổi tên bài, ảnh bìa, định dạng hoặc thêm bài, sửa `PROFILE_CONFIG` trong `index.html`: `images.avatar` cho avatar, `tracks` cho danh sách nhạc. Mỗi bài có `title`, `subtitle`, `src`, `cover`, `bpm` và `scene`. Đường dẫn tính từ `index.html`, ví dụ `./media/music/01.mp3`. Có thể tắt tiếng khi giữ bằng `holdSound: false`.
3. Để cập nhật website, tải tệp đã thay vào đúng thư mục trên nhánh `main` của GitHub. Sau khi Pages triển khai xong, nhấn `Ctrl + F5` nếu trình duyệt còn giữ bản cũ.

Trang tự tạo tiếng gió và chuông lúc giữ mở cổng bằng Web Audio. `hold.mp3` chỉ dùng khi không tạo được âm thanh bằng Web Audio.

Để dùng lại hình capybara hoặc nhạc tạo tại chỗ, đặt `images.avatar` hoặc `src` của bài tương ứng thành chuỗi rỗng `''`. Khi không mở được tệp, trang giữ avatar mặc định hoặc chuyển sang nhạc ambient nếu trình duyệt hỗ trợ Web Audio.

Các tệp trong thư mục này được công khai cùng website. Chỉ đưa ảnh và âm thanh bạn muốn chia sẻ lên đây.
