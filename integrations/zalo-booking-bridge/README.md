# Cầu nối báo đơn đặt phòng Túi Ba Gang vào nhóm Zalo lễ tân

Module này giúp bot Zalo trong gói `hnnp-bot-clean` tự động phát hiện yêu cầu đặt phòng mới trên Supabase và nhắn ngay vào nhóm Zalo nội bộ của lễ tân, mà **không cần server SSR cho website** và **không cần mở port webhook ra ngoài**.

> [!WARNING]
> Bot sử dụng API Zalo không chính thức (`zca-js`). Chỉ đăng nhập bằng **tài khoản Zalo phụ**, tuyệt đối không dùng số hotline chính hoặc tài khoản cá nhân quan trọng.

## 1. Kiến trúc hoạt động

```text
Khách đặt phòng trên web (/lien-he)
        │
        ▼
Supabase (public.tbgang_bookings)
        │  [Polling 15s qua JWT tài khoản lễ tân admin + RLS]
        ▼
TuibagangBookingWatcher (chạy trong hnnp-bot-clean)
        │  [adapter.sendText({ threadId, threadType: "group", text })]
        ▼
Nhóm Zalo nội bộ lễ tân
```

- Lần đầu khởi động (khi chưa có `Data/tuibagang-booking-cursor.json`), watcher tự lấy mốc thời gian hiện tại để không gửi lại toàn bộ đơn cũ.
- Mỗi đơn chỉ gửi một lần nhờ lưu `lastCreatedAt` và danh sách `notifiedIds` sau khi gửi thành công.

## 2. Cách gắn vào `hnnp-bot-clean` (3 bước)

### Bước 1: Chép tệp cầu nối vào bot
Giải nén `hnnp-bot-clean.zip` ra một thư mục riêng (tách biệt khỏi thư mục website), sau đó chép:
- `integrations/zalo-booking-bridge/TuibagangBookingWatcher.js` → `hnnp-bot-clean/App/TuibagangBookingWatcher.js`

### Bước 2: Gắn vào `hnnp-bot-clean/zalo.js`
1. Thêm import ở đầu tệp `zalo.js`:
```js
import { startTuibagangBookingWatcher } from "./App/TuibagangBookingWatcher.js";
```
2. Sau đoạn khởi động dashboard / `logger.ready(...)`, thêm:
```js
const bookingWatcher = startTuibagangBookingWatcher(bot, logger);
```
3. Trong hàm `shutdown(signal)` (trước `db.flush()`), thêm dòng dọn timer:
```js
bookingWatcher?.stop?.();
```

### Bước 3: Điền biến môi trường vào `.env`
1. Thêm các biến trong `env.tuibagang.example` vào `.env` của `hnnp-bot-clean`.
2. Thêm bot (tài khoản phụ) vào nhóm Zalo nội bộ của lễ tân, gõ `!id` trong nhóm để lấy ID nhóm điền vào `TUIBAGANG_ZALO_GROUP_ID`.
3. Khởi động lại bot (`node zalo.js` hoặc `pm2 restart`). Khi thấy log:
   `[TuibagangZalo] Đã bật thông báo đơn mới về nhóm ...`
   thì gửi thử một đơn tại `/lien-he/` để xác nhận tin nhắn đổ về nhóm Zalo.
