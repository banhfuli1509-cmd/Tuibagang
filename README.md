# Túi Ba Gang Central Hotel

Bản nền website tiếng Việt cho khách tìm phòng và liên hệ đặt phòng ở trung tâm Đà Lạt. Đọc [SPEC.md](SPEC.md) để xem phạm vi MVP và [AGENTS.md](AGENTS.md) để xem quy tắc bàn giao.

## Chạy trên máy

Dùng Node.js 24 LTS. Sau khi chủ dự án duyệt bước cài gói, cài phụ thuộc và kiểm tra bản production.

```sh
npm install
npm run lint
npm run build
npm start
```

Mở `http://localhost:3000`. Danh sách phòng có hai mục dữ liệu mẫu. Nút đặt phòng dùng hotline. Form gửi email, ảnh phòng thật, tên miền và Google Maps thuộc các bước tiếp theo trong đặc tả.
