# Folioxa Clean — Mẫu Portfolio HTML/CSS/JS Thuần (Tự Sửa Trong 5 Phút)

Mẫu hồ sơ năng lực (Portfolio) viết lại hoàn toàn bằng **HTML / CSS / JS thuần** — không phụ thuộc Framer, không cần cài Node.js hay build tool. Mở trực tiếp `index.html` trên máy tính là chạy ngay!

## Cấu trúc thư mục
```text
folioxa-template/
├── data.js                 # 👈 CHỈ CẦN SỬA FILE NÀY (toàn bộ chữ, ảnh, dự án, chứng chỉ)
├── index.html              # Trang chủ
├── projects.html           # Trang danh sách tất cả dự án
├── project.html            # Trang chi tiết dự án (tự động đọc từ data.js)
├── contact.html            # Trang liên hệ
├── 404.html                # Trang báo lỗi 404
└── assets/
    ├── css/styles.css      # Giao diện & hiệu ứng
    ├── js/app.js           # Xử lý hiển thị & tương tác
    ├── fonts/              # Font Afacad Flux (hỗ trợ tiếng Việt sẵn)
    ├── images/             # Ảnh chân dung & avatar
    ├── logos/              # 12 logo công cụ Marketing (SVG)
    └── projects/           # Ảnh nền các dự án
```

## Cách tự chỉnh sửa nội dung
1. Mở file **`data.js`** bằng bất kỳ trình soạn thảo nào (Notepad, VS Code, Sublime Text...).
2. Thay đổi tên, chức danh, email, số điện thoại, lịch sử làm việc, kỹ năng, dự án và chứng chỉ theo chú thích tiếng Việt có sẵn trong file.
3. Để đổi ảnh, chỉ cần thay file mới vào thư mục `assets/images/` hoặc `assets/projects/` giữ nguyên tên file (hoặc cập nhật đường dẫn trong `data.js`).
4. Lưu file (`Ctrl + S`) và bấm đúp **`index.html`** để xem kết quả ngay trên trình duyệt.

## Cách đưa website lên mạng miễn phí
- **GitHub Pages:** Upload thư mục lên GitHub → `Settings` → `Pages` → chọn nhánh `main` → lưu lại.
- **Netlify Drop:** Kéo thả trực tiếp thư mục `folioxa-template` vào [app.netlify.com/drop](https://app.netlify.com/drop) là có link online sau 15 giây.
- **Vercel / Cloudflare Pages:** Kết nối repo GitHub, không cần điền Build Command (Output directory là `.`).
