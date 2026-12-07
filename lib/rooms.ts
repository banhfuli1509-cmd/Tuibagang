const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "";

export type RoomImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type Room = {
  slug: string;
  name: string;
  summary: string;
  capacityLabel: string;
  beddingNote: string;
  bookingNote: string;
  images: readonly RoomImage[];
};

export const rooms: readonly Room[] = [
  {
    slug: "phong-doi",
    name: "Phòng đôi",
    summary: "Liên hệ để hỏi lựa chọn phòng cho hai khách.",
    capacityLabel: "Phù hợp cho 2 khách",
    beddingNote: "Giường đôi; xác nhận tầng và hướng phòng khi đặt",
    bookingNote: "Xác nhận giá theo ngày và tình trạng phòng trống qua lễ tân",
    images: [
      {
        src: `${basePath}/a04-fb-phong-giuong-doi.jpg`,
        alt: "Phòng đôi tại Túi Ba Gang Central Hotel với giường đôi gọn gàng",
        width: 480,
        height: 480,
        caption: "Không gian phòng giường đôi · Ảnh Facebook chính thức",
      },
      {
        src: `${basePath}/a03-fb-phong-cua-kinh-gach.jpg`,
        alt: "Góc phòng với cửa kính lớn và mảng tường gạch tại Túi Ba Gang Central Hotel",
        width: 480,
        height: 480,
        caption: "Chi tiết cửa kính và mảng tường gạch · Ảnh Facebook chính thức",
      },
    ],
  },
  {
    slug: "phong-gia-dinh",
    name: "Deluxe Family Room",
    summary: "Liên hệ để hỏi lựa chọn phòng cho gia đình hoặc nhóm nhỏ.",
    capacityLabel: "Phù hợp cho gia đình hoặc nhóm nhỏ",
    beddingNote: "Không gian rộng có tủ đồ; xác nhận số giường theo số khách",
    bookingNote: "Xác nhận giá theo ngày và tình trạng phòng trống qua lễ tân",
    images: [
      {
        src: `${basePath}/a05-fb-phong-giuong-va-tu.jpg`,
        alt: "Phòng Deluxe Family Room tại Túi Ba Gang Central Hotel với giường và tủ gỗ",
        width: 480,
        height: 480,
        caption: "Không gian Deluxe Family Room · Ảnh Facebook chính thức",
      },
      {
        src: `${basePath}/a03-fb-phong-cua-kinh-gach.jpg`,
        alt: "Góc phòng với cửa kính lớn và mảng tường gạch tại Túi Ba Gang Central Hotel",
        width: 480,
        height: 480,
        caption: "Chi tiết cửa kính và mảng tường gạch · Ảnh Facebook chính thức",
      },
    ],
  },
];

export function findRoom(slug: string) {
  return rooms.find((room) => room.slug === slug || `${room.slug}-mau` === slug);
}
