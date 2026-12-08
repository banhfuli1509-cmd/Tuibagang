# Kiến trúc Hệ thống Túi Ba Gang Central Hotel

Tài liệu trực quan hóa kiến trúc, luồng tương tác và cơ chế bảo mật của hệ thống website & đặt phòng **Túi Ba Gang Central Hotel** theo nguyên tắc **Diagram Design** (tách góc nhìn, phân ranh giới trách nhiệm rõ ràng, bám sát mã nguồn thực tế).

## 1. Kiến trúc Tổng thể & Phân luồng Yêu cầu

```mermaid
flowchart LR
    subgraph Users["Người dùng"]
        Guest["Khách du lịch"]
        Staff["Lễ tân / Quản trị"]
    end

    subgraph NextApp["Next.js 16 App Router (Static Export / Server)"]
        direction TB
        PublicPages["Trang nội dung tĩnh\n/, /phong, /phong/[slug]\n/gioi-thieu, /vi-tri, /tien-nghi\n/thu-vien, /faq"]
        BookingPage["/lien-he\nBookingForm"]
        LookupPage["/tra-cuu\nLookupForm"]
        AdminPage["/quan-tri\nBookingAdmin\n(Mở bằng bấm 3 lần logo)"]
        StaticData["Dữ liệu TypeScript (lib/)\nhotel, rooms, faq, gallery"]
        ApiClient["lib/booking-api.ts\nTimeout 12s · Validate payload"]
    end

    subgraph Fallback["Kênh dự phòng (khi không có Supabase)"]
        CustomEp["NEXT_PUBLIC_BOOKING_ENDPOINT\n(Webhook / Email API)"]
        Manual["Chế độ thủ công\nSao chép tóm tắt + Gọi 02633 837 837"]
    end

    subgraph Supabase["Supabase Backend"]
        direction TB
        Auth["GoTrue Auth\n/auth/v1/token"]
        PostgREST["PostgREST API\n/rest/v1/*"]
        PublicSchema["Schema public\nBảng tbgang_bookings (RLS)\nRPC Invoker"]
        PrivateSchema["Schema tbgang_booking_private\nHàm SECURITY DEFINER\nTrigger kiểm tra trạng thái"]
    end

    Guest --> PublicPages
    Guest --> BookingPage
    Guest --> LookupPage
    Staff --> AdminPage

    PublicPages --> StaticData
    BookingPage -->|"Có cấu hình Supabase"| ApiClient
    BookingPage -->|"Có endpoint riêng"| CustomEp
    BookingPage -->|"Chưa cấu hình"| Manual
    LookupPage --> ApiClient
    AdminPage --> ApiClient

    ApiClient -->|"Đăng nhập JWT"| Auth
    ApiClient -->|"RPC & REST"| PostgREST
    PostgREST --> PublicSchema
    PublicSchema -->|"Ủy quyền đặc quyền"| PrivateSchema
```

**Đối chiếu mã nguồn:**
- Cấu hình xuất tĩnh / server: [next.config.ts](../next.config.ts)
- Trang chủ và bố cục: [app/page.tsx](../app/page.tsx), [docs/trang-chu.md](trang-chu.md)
- Tầng gọi API & phân loại lỗi: [lib/booking-api.ts](../lib/booking-api.ts)

---

## 2. Luồng Tương tác Đặt phòng, Tra cứu & Quản trị

```mermaid
sequenceDiagram
    autonumber
    actor G as Khách du lịch
    actor A as Lễ tân (Admin)
    participant UI as Next.js Client UI
    participant API as Supabase Auth / PostgREST
    participant DB as PostgreSQL (RLS + Private Schema)

    rect rgb(235, 245, 255)
        Note over G,DB: Luồng 1 — Gửi yêu cầu đặt phòng (/lien-he)
        G->>UI: Điền form & gửi yêu cầu
        UI->>UI: validateBookingInput() + Tạo UUID request_id (idempotency)
        UI->>API: POST /rest/v1/rpc/tbgang_create_booking (anon key)
        API->>DB: tbgang_booking_private.create_booking() [SECURITY DEFINER]
        DB->>DB: Kiểm tra ngày nhận phòng (Asia/Ho_Chi_Minh) & ON CONFLICT (request_id)
        DB-->>UI: Trả BookingReceipt (booking_code 32 ký tự hex, status = pending)
        UI-->>G: Hiển thị mã tra cứu & nút sao chép
    end

    rect rgb(240, 252, 244)
        Note over G,DB: Luồng 2 — Tra cứu trạng thái (/tra-cuu)
        G->>UI: Nhập mã tra cứu 32 ký tự hex
        UI->>API: POST /rest/v1/rpc/tbgang_lookup_booking
        API->>DB: tbgang_booking_private.lookup_booking() [SECURITY DEFINER]
        DB-->>UI: Chỉ trả mã, hạng phòng, ngày, số khách, trạng thái (ẩn PII)
        UI-->>G: Hiển thị trạng thái hiện tại
    end

    rect rgb(255, 246, 235)
        Note over A,DB: Luồng 3 — Quản trị 3 bước (/quan-tri)
        A->>UI: Nhập email & mật khẩu
        UI->>API: 1) POST /auth/v1/token?grant_type=password
        API-->>UI: Trả JWT access_token
        UI->>API: 2) POST /rest/v1/rpc/tbgang_is_booking_admin (Bearer JWT)
        API->>DB: Kiểm tra app_metadata.tuibagang_booking_admin = true
        DB-->>UI: true (hợp lệ)
        UI->>API: 3) GET / PATCH /rest/v1/tbgang_bookings (Bearer JWT)
        API->>DB: Kiểm tra RLS Policy + Trigger update_status()
        DB-->>UI: Danh sách đầy đủ / Bản ghi đã cập nhật trạng thái
    end
```

**Điểm thiết kế chính:**
- **Chống tạo đơn trùng (Idempotency)**: [app/lien-he/booking-form.tsx](../app/lien-he/booking-form.tsx) giữ nguyên `request_id` khi người dùng thử lại cùng nội dung; PostgreSQL dùng `ON CONFLICT (request_id) DO NOTHING` và xác minh payload đồng nhất.
- **Tối thiểu hóa PII khi tra cứu**: [app/tra-cuu/lookup-form.tsx](../app/tra-cuu/lookup-form.tsx) chỉ nhận các trường trạng thái cơ bản, không lộ `full_name`, `contact` hay `note`.

---

## 3. Máy Trạng thái & Ranh giới Bảo mật Dữ liệu

```mermaid
stateDiagram-v2
    [*] --> pending: Khách tạo yêu cầu\n(tbgang_create_booking)

    pending --> confirmed: Lễ tân xác nhận phòng
    pending --> cancelled: Lễ tân / Khách hủy

    confirmed --> completed: Khách hoàn tất lưu trú
    confirmed --> cancelled: Hủy sau khi xác nhận

    completed --> [*]: Trạng thái cuối (khóa)
    cancelled --> [*]: Trạng thái cuối (khóa)

    note right of pending
        Chuyển đổi trái luật bị chặn ở 2 lớp:
        1. UI: lib/booking.ts (bookingTransitions)
        2. DB: Trigger tbgang_booking_update_status
           (ném mã lỗi PostgreSQL 23514)
    end note
```

### Ma trận Ranh giới Bảo mật (Defense-in-Depth)

| Vai trò / Lớp | Bảng `public.tbgang_bookings` | Schema `tbgang_booking_private` | Cơ chế thực thi |
| --- | --- | --- | --- |
| `anon` (Khách vãng lai) | `REVOKE ALL` (không đọc/ghi trực tiếp) | Chỉ thực thi qua 2 hàm RPC `create_booking` và `lookup_booking` | `SECURITY INVOKER` gọi `SECURITY DEFINER` trong schema ẩn |
| `authenticated` (Chưa có cờ admin) | Bị chặn bởi RLS (`tbgang_is_booking_admin()` trả `false`) | Không gọi được hàm nội bộ khác | Kiểm tra JWT `app_metadata.tuibagang_booking_admin` |
| `authenticated` (Lễ tân Admin) | Chỉ được `SELECT` và `UPDATE (status)` | Không sửa trực tiếp các cột thông tin khách | Column-level `GRANT UPDATE (status)` + RLS + Trigger `update_status()` |

**Đối chiếu mã nguồn:**
- Luật chuyển trạng thái & kiểm tra dữ liệu client: [lib/booking.ts](../lib/booking.ts)
- RLS, phân quyền cột, schema ẩn & trigger: [supabase/migrations/20261208000000_create_tuibagang_booking.sql](../supabase/migrations/20261208000000_create_tuibagang_booking.sql)
- Giao diện quản trị lễ tân: [app/quan-tri/booking-admin.tsx](../app/quan-tri/booking-admin.tsx)
