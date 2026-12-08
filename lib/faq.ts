import { hotel } from "@/lib/hotel";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: readonly FaqItem[] = [
  {
    id: "vi-tri-cho-da-lat",
    question: "Khách sạn nằm ở đâu và cách chợ Đà Lạt bao xa?",
    answer: `Khách sạn tọa lạc tại ${hotel.address}; cách chợ Đà Lạt 400 m, khoảng 6 phút đi bộ theo Google Maps, thuận tiện đi bộ ra khu Hòa Bình và Hồ Xuân Hương.`,
  },
  {
    id: "dat-phong-va-gia",
    question: "Làm sao để hỏi giá phòng theo ngày và đặt phòng?",
    answer: `Bạn có thể gọi trực tiếp hotline lễ tân ${hotel.phone}, liên hệ booking ${hotel.bookingPhone}, hoặc gửi yêu cầu đặt phòng trực tuyến (ngày nhận phòng bắt đầu từ ngày mai) tại trang Liên hệ để được xác nhận tình trạng phòng và giá theo ngày.`,
  },
  {
    id: "tra-cuu-yeu-cau",
    question: "Sau khi gửi yêu cầu đặt phòng, tôi kiểm tra trạng thái ở đâu?",
    answer: "Khi hệ thống ghi nhận yêu cầu và cấp mã tra cứu 32 ký tự, bạn có thể mở trang Tra cứu để theo dõi trạng thái xử lý từ lễ tân.",
  },
  {
    id: "hang-phong-hien-co",
    question: "Khách sạn hiện có những hạng phòng nào?",
    answer: "Hiện có Phòng đôi (phù hợp cho 2 khách) và Deluxe Family Room (phù hợp cho gia đình hoặc nhóm nhỏ). Bạn có thể xem hình ảnh thực tế tại trang Phòng và Thư viện.",
  },
  {
    id: "xac-nhan-tien-nghi",
    question: "Tôi cần hỏi về Wi-Fi, loại giường hoặc chỗ đỗ xe thì liên hệ thế nào?",
    answer: `Bạn có thể xem mục Tiện nghi hoặc gọi ${hotel.phone} để lễ tân xác nhận chi tiết theo từng hạng phòng và thời điểm lưu trú.`,
  },
];
