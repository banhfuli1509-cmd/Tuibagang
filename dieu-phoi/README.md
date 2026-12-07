# Bảng điều phối Túi Ba Gang

| Nhóm việc | Phụ trách dự kiến | Phạm vi |
| --- | --- | --- |
| [Nghiên cứu và nội dung](01-nghien-cuu-noi-dung/README.md) | Grok | Nguồn tham khảo, dữ liệu phòng, nội dung và tài sản thương hiệu |
| [Giao diện và phát triển](02-giao-dien-phat-trien/README.md) | Cursor | Giao diện, mã website và luồng đặt phòng theo phiếu việc |
| [Kiểm thử và duyệt](03-kiem-thu-duyet/README.md) | Antigravity | Kiểm tra preview, ghi lỗi và đối chiếu tiêu chí nghiệm thu |
| [Tích hợp và phát hành](04-tich-hop-phat-hanh/README.md) | Codex | Git, lint, build và kiểm tra tích hợp |

ChatGPT phụ trách lập kế hoạch, chốt phạm vi, chỉ định người nhận và theo dõi các điểm phụ thuộc. Tên công cụ trong bảng là phân công dự kiến.

## Luồng xử lý

1. Sao chép [mẫu phiếu việc](mau/PHIEU-VIEC.md) vào thư mục đúng nhóm, ví dụ `TBG-002.md`. Thêm dòng bên dưới có liên kết đến phiếu.
2. Ghi người phụ trách, người nhận, đường dẫn được sửa và tiêu chí nghiệm thu. Dùng trạng thái `Chờ giao`, `Đang làm`, `Chờ xử lý`, `Chờ duyệt` hoặc `Đã nhận`.
3. Khi có kết quả, tạo `ban-giao/<mã việc>/BAN-GIAO.md` từ [mẫu bàn giao](mau/BAN-GIAO.md) và thêm liên kết trong bảng.
4. Người nhận ghi kết quả duyệt trong bản bàn giao. Nếu cần sửa, trả về `Đang làm` và ghi mục cần sửa. Khi người nhận xác nhận, cập nhật phiếu và bảng sang `Đã nhận`.

## Công việc

| Phiếu việc | Người phụ trách | Người nhận | Trạng thái | Hồ sơ |
| --- | --- | --- | --- | --- |
| [TBG-001 · Dựng bộ điều phối](04-tich-hop-phat-hanh/TBG-001.md) | Codex | Chủ dự án Túi Ba Gang | Chờ duyệt | [Bàn giao TBG-001](ban-giao/TBG-001/BAN-GIAO.md) |

| [TBG-002 · Kiểm kê lệnh kiểm tra website](04-tich-hop-phat-hanh/TBG-002.md) | Codex qua Agent Orchestrator | Chủ dự án Túi Ba Gang | Chờ giao | — |
