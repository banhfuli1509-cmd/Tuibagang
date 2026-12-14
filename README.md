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

## Đặt phòng và quản trị

- Khách gửi yêu cầu tại `/lien-he/#yeu-cau-dat-phong` và dùng mã nhận được để xem trạng thái tại `/tra-cuu/`. Lễ tân xem và cập nhật trạng thái tại `/quan-tri/` hoặc mở trang bằng ba lần bấm nhanh vào thương hiệu.
- Hotline đặt phòng: **0395561561**. Fanpage hỗ trợ 24/7: https://www.facebook.com/profile.php?id=100093616328959
- Áp dụng migration `supabase/migrations/20261208000000_create_tuibagang_booking.sql` lên project Supabase của Túi Ba Gang. Giữ schema `tbgang_booking_private` ngoài danh sách schema được Data API công bố.
- Trong GitHub Actions Variables hoặc `.env.local` cho preview, cấu hình `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (dạng `sb_publishable_…`). Không đặt secret key, service role hay mật khẩu vào Git.
- Chủ dự án tạo tài khoản bằng email và mật khẩu trong Supabase Authentication. Dùng UUID của người dùng đó thay cho `<UUID>` để cấp quyền trong SQL Editor, sau đó đăng nhập lại để nhận quyền mới.

  ```sql
  update auth.users
     set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
       || '{"tuibagang_booking_admin": true}'::jsonb
   where id = '<UUID>'::uuid;
  ```

- Yêu cầu được lưu vào Supabase và hiện trong trang quản trị. Trạng thái ban đầu là chờ lễ tân xác nhận. Luồng này chưa gửi thông báo email tự động.
