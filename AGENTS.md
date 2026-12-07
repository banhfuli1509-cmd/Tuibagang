# Túi Ba Gang Central Hotel

Đọc `SPEC.md` trước khi sửa. Trả lời bằng tiếng Việt. ChatGPT chốt đầu bài, giao nhánh và phạm vi tệp, điều phối và nghiệm thu. Codex Desktop sở hữu toàn bộ phần nền ở Phase 1. Sau bàn giao, Cursor Ultra triển khai giao diện và tính năng lõi. Codex Desktop hỗ trợ Git, build và kiểm tra cục bộ. Grok Bot chuẩn bị nguồn và tư liệu. Antigravity chỉ làm các lượt kiểm thử và rà soát nhẹ.

- Mỗi tệp có một tác nhân được phép ghi tại một thời điểm. Dừng và báo Manager nếu gặp tệp dùng chung hoặc cần đổi phạm vi. Với `/run-workflow`, mở đúng dự án Git và dùng `workspace="branch"` cho từng agent chạy song song.
- Mỗi lượt bàn giao ghi nhánh, commit, tệp đã sửa và kết quả kiểm tra. Tác nhân khác rà soát hoặc kiểm thử chéo theo `SPEC.md`.
- Trước lệnh cài phần mềm hoặc phụ thuộc, sửa tệp hệ thống hoặc ghi đè dữ liệu, nêu lệnh và tác động rồi chờ người dùng trả lời **“Đồng ý”**. Push, phát hành và những thao tác gửi dữ liệu cần được cấp quyền cụ thể.
- Giữ phạm vi MVP và nhãn **Dữ liệu mẫu** cho phòng chưa xác nhận. Chỉ dùng ảnh phòng và thông tin giá đã duyệt khi công bố.
- Ưu tiên Server Components. Khi triển khai motion, dùng một GSAP ticker để gọi Lenis với `autoRaf: false`, cập nhật ScrollTrigger theo sự kiện cuộn và áp dụng `gsap.ticker.lagSmoothing(0)`. Dọn ticker và listener khi tháo component. Khi bật `prefers-reduced-motion`, giữ cuộn gốc và bỏ hiệu ứng không thiết yếu.


## Điều phối và bàn giao

Đọc [bảng điều phối](dieu-phoi/README.md) và phiếu việc trước khi thực hiện. Chỉ sửa đường dẫn được nêu trong phiếu. Ghi trạng thái Đang làm khi bắt đầu. Khi có kết quả, lưu hồ sơ theo [mẫu bàn giao](dieu-phoi/mau/BAN-GIAO.md) vào dieu-phoi/ban-giao/<mã việc>/BAN-GIAO.md, dẫn liên kết từ phiếu, rồi chuyển phiếu sang Chờ duyệt. Người nhận kiểm tra và ghi quyết định trong hồ sơ.
