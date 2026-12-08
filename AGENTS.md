# Túi Ba Gang Central Hotel

Đọc `SPEC.md` và `docs/trang-chu.md` trước khi làm việc với trang chủ. Trao đổi bằng tiếng Việt. Áp dụng các quyết định mới nhất đã được chủ dự án duyệt. Báo chủ dự án khi tài liệu có điểm mâu thuẫn ảnh hưởng đến nghiệm thu.

## Phân công

- **Chủ dự án / Manager** chốt yêu cầu, giao nhánh và phạm vi, duyệt tư liệu và nghiệm thu trước khi chuyển sang phần khác.
- **Cursor Ultra** phụ trách triển khai giao diện và tính năng đã duyệt. Cursor đối chiếu mã với sơ đồ, chạy kiểm tra ban đầu và bàn giao nhánh, commit, tệp đã sửa cùng các điểm còn thiếu.
- **Grok Bot** nghiên cứu, xác minh và chuẩn bị tư liệu. Với mỗi mục, bàn giao nguồn, thông tin xác minh, quyền sử dụng nếu có và trạng thái duyệt. Phạm vi gồm ảnh, nội dung nổi bật, thông tin phòng, đánh giá và địa điểm.
- **Antigravity** kiểm thử độc lập trên bản Cursor bàn giao. Ghi thiết bị hoặc kích thước màn hình, bước tái hiện, kết quả mong đợi, kết quả thực tế và bằng chứng. Chuyển lỗi về người phụ trách sửa.
- **Codex Desktop** rà soát mã, đối chiếu tài liệu, kiểm thử tích hợp, quản lý Git và triển khai. Kiểm tra commit, build và bản công khai sau khi được phép push hoặc phát hành. Việc sửa giao diện hoặc tính năng do Cursor thực hiện, trừ khi chủ dự án giao riêng.

## Nghiệm thu trang chủ trước khi chuyển phần

1. Đối chiếu trang `/` (`app/page.tsx` và HTML xuất ra) với đặc tả và sơ đồ. Kiểm tra thứ tự header, hero, điểm nổi bật, hạng phòng, vị trí, tiện nghi, đánh giá, nút đặt phòng cuối trang và footer. Kiểm tra đích đến và hành vi của từng liên kết hoặc nút theo sơ đồ.
2. Trước khi dựng hoặc đổi từng khối, ghi vào sơ đồ mục đích, nội dung hoặc thao tác chính, nguồn đã đối chiếu và trạng thái duyệt. Với hero, ghi ảnh mô tả nơi nào, nguồn và quyền sử dụng, vai trò của ảnh, cách cắt trên điện thoại và máy tính, tiêu đề và nút chính. Với điểm nổi bật, ghi căn cứ cho từng thông tin như vị trí hoặc thời gian đi bộ. Với phòng, tiện nghi và đánh giá, đối chiếu từng dữ kiện trước khi dùng.
3. Cursor bàn giao bản xem trước. Antigravity kiểm thử độc lập. Codex rà soát, chạy lint và build, kiểm tra một H1, menu, liên kết phòng, nút đặt phòng, bàn phím và bố cục ít nhất ở 390 px và 1440 px.
4. Chỉ chuyển sang phần khác khi chủ dự án duyệt kết quả trang chủ và chốt cách xử lý các mục còn thiếu. Ghi rõ mục nào đạt, mục nào cần bổ sung hoặc được chủ dự án chấp nhận tạm thời, kèm bằng chứng và người phụ trách.

## Quy tắc làm việc

- Khi nhiệm vụ thuộc không gian mã của Antigravity IDE và agent tích hợp có thể thực hiện, Codex mở khung chat bằng `Ctrl+L` và giao việc cho agent đó. Lệnh bàn giao nêu mục tiêu, phạm vi đã giao, tệp liên quan và tiêu chí nghiệm thu. Codex không trực tiếp sửa mã nguồn thay cho agent. Sau khi agent bàn giao, Codex rà soát kết quả theo phân công.
- Nếu agent tích hợp không khả dụng hoặc nhiệm vụ vượt phạm vi đã giao, Codex báo chủ dự án để xác định cách xử lý.

- Mỗi tệp có một tác nhân được phép ghi tại một thời điểm. Dừng và báo Manager nếu gặp tệp dùng chung hoặc cần đổi phạm vi. Với `/run-workflow`, mở đúng dự án Git và dùng `workspace="branch"` cho từng agent chạy song song.
- Mỗi lượt bàn giao ghi nhánh, commit, tệp đã sửa và kết quả kiểm tra. Tác nhân khác rà soát hoặc kiểm thử chéo theo `SPEC.md`.
- Trước lệnh cài phần mềm hoặc phụ thuộc, sửa tệp hệ thống hoặc ghi đè dữ liệu, nêu lệnh và tác động rồi chờ người dùng trả lời **“Đồng ý”**. Push, phát hành và những thao tác gửi dữ liệu cần được cấp quyền cụ thể.
- Giữ phạm vi MVP và nhãn **Dữ liệu mẫu** cho phòng chưa xác nhận. Chỉ dùng ảnh phòng và thông tin giá đã duyệt khi công bố.
- Ưu tiên Server Components. Khi triển khai motion, dùng một GSAP ticker để gọi Lenis với `autoRaf: false`, cập nhật ScrollTrigger theo sự kiện cuộn và áp dụng `gsap.ticker.lagSmoothing(0)`. Dọn ticker và listener khi tháo component. Khi bật `prefers-reduced-motion`, giữ cuộn gốc và bỏ hiệu ứng không thiết yếu.
