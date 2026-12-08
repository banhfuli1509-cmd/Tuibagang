# Túi Ba Gang Central Hotel Đà Lạt

Website mobile-first cho khách du lịch trong và ngoài nước tìm chỗ ở trung tâm Đà Lạt, xem thông tin phòng và liên hệ đặt phòng trực tiếp. Thẩm mỹ hiện đại, ấm và tiết chế, phát triển từ nhận diện thật của khách sạn.

## Thương hiệu và nguồn

- Túi Ba Gang Central Hotel, 63A–63B đường Ba Tháng Hai, phường Xuân Hương, Đà Lạt.
- Hotline **02633 837 837**. Liên kết gọi `tel:02633837837`.
- Cách chợ Đà Lạt 400 m, khoảng 6 phút đi bộ theo Google Maps. Khách sạn gần khu Hòa Bình và Hồ Xuân Hương.
- [Facebook chính thức do chủ thương hiệu cung cấp](https://www.facebook.com/tuibagang.central/). Logo lấy từ tệp chủ thương hiệu gửi. Ảnh chụp Instagram là tư liệu tham khảo nhận diện.
- [Repo Tuibagang](https://github.com/banhfuli1509-cmd/Tuibagang). Tên miền chính thức cấu hình trước khi phát hành.

## Phạm vi MVP

1. Trang chủ và danh sách phòng, có trang riêng cho từng hạng phòng, ảnh đã duyệt, tiện nghi, sức chứa và giá tham khảo.
2. CTA đặt phòng ưu tiên hotline và form yêu cầu đặt phòng gửi email cho lễ tân.
3. Trang giới thiệu và liên hệ, có Google Maps và thông tin tên, địa chỉ, số điện thoại nhất quán.

Thanh toán trực tuyến, blog, FAQ mở rộng, đa ngôn ngữ phức tạp, tour 3D và gói trải nghiệm nâng cao thuộc các giai đoạn sau.

## Phase 1 · Nền tảng

- Node.js 24 LTS, npm, Next.js App Router, TypeScript, Tailwind CSS và ESLint. Dựng `/`, `/phong`, `/phong/[slug]`, `/gioi-thieu` và `/lien-he`.
- Danh sách phòng lấy từ dữ liệu TypeScript nội bộ. Phòng mẫu ghi rõ trạng thái, sức chứa và giá mẫu. Slug không tồn tại trả `404`. Bản nền đặt `noindex`.
- Header điều hướng và nút gọi hoạt động. Trang liên hệ dành chỗ cho form ở Phase 2. Xây khung trung tính bằng logo đính kèm; ảnh phòng và bộ màu hoàn chỉnh dùng tài sản được chủ khách sạn cung cấp ở Phase 2.
- Nghiệm thu bằng `npm run lint`, `npm run build` và bản production chạy cục bộ. Kiểm tra năm route, phòng có và không có slug hợp lệ, liên kết hotline, điều hướng bàn phím, một `H1` mỗi trang và bố cục 390 px / 1440 px.

## Bàn giao các giai đoạn sau

- Phase 2 hoàn thiện giao diện và form gửi qua máy chủ. Cấu hình địa chỉ lễ tân và thông tin dịch vụ gửi email ngoài mã nguồn. Chỉ báo thành công khi dịch vụ xác nhận đã nhận yêu cầu gửi. Xác minh bản đồ và tọa độ trước khi nhúng.
- Phase 3 cấu hình HTTPS, URL chuẩn, metadata riêng cho từng trang, `robots.txt`, `sitemap.xml` và JSON-LD. Kiểm tra `Hotel` / `LodgingBusiness`, `HotelRoom` và thông tin địa phương nhất quán với nội dung hiển thị. Dùng Schema Markup Validator cho cú pháp Schema.org và Rich Results Test cho tính năng Google hỗ trợ.
- Phase 4 dùng GSAP, ScrollTrigger và Lenis theo quy tắc trong `AGENTS.md`. Có thể chọn chi tiết nhẹ từ React Bits hoặc 21st.dev khi hợp với giao diện. Tôn trọng lựa chọn giảm chuyển động.
- Nghiệm thu bản ra mắt trên điện thoại và máy tính, kiểm tra form, hotline, nội dung, liên kết và ảnh WebP có alt. Ưu tiên tải ảnh hero nếu đó là phần tử LCP, tải lười các ảnh dưới màn hình đầu. PageSpeed mobile tối thiểu 85, mục tiêu 90. Mục tiêu LCP < 2,5 s, CLS < 0,1 và INP < 200 ms khi đã có đủ dữ liệu người dùng.
