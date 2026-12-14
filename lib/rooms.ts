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
  viewLabel: string;
  areaLabel: string;
  bedLabel: string;
  priceLabel: string;
  capacityLabel: string;
  beddingNote: string;
  bookingNote: string;
  images: readonly RoomImage[];
};

export const rooms: readonly Room[] = [
  {
    slug: "deluxe",
    name: "Deluxe",
    summary: "Phòng đôi hướng thành phố, không gian 28 m².",
    viewLabel: "Hướng thành phố",
    areaLabel: "28 m²",
    bedLabel: "1 giường đôi",
    priceLabel: "525.000 VNĐ",
    capacityLabel: "2 người",
    beddingNote: "1 giường đôi · 2 người lớn",
    bookingNote: "Xác nhận giá theo ngày và tình trạng phòng trống qua lễ tân",
    images: [
      { src: `${basePath}/deluxe-01.png`, alt: "Phòng Deluxe tại Túi Ba Gang Central Hotel", width: 960, height: 720, caption: "Deluxe · Không gian phòng" },
      { src: `${basePath}/deluxe-02.png`, alt: "Giường phòng Deluxe", width: 960, height: 720, caption: "Deluxe · Giường đôi" },
      { src: `${basePath}/deluxe-03.png`, alt: "Không gian phòng Deluxe", width: 960, height: 720, caption: "Deluxe · Góc phòng" },
      { src: `${basePath}/deluxe-04.png`, alt: "Chi tiết phòng Deluxe", width: 960, height: 720, caption: "Deluxe · Chi tiết nội thất" },
      { src: `${basePath}/deluxe-05.png`, alt: "Hướng thành phố từ phòng Deluxe", width: 960, height: 720, caption: "Deluxe · Hướng thành phố" },
    ],
  },
  {
    slug: "deluxe-triple",
    name: "Deluxe Triple",
    summary: "Phòng ba người hướng thành phố, diện tích 30 m².",
    viewLabel: "Hướng thành phố",
    areaLabel: "30 m²",
    bedLabel: "1 giường đôi + 1 giường đơn",
    priceLabel: "680.000 VNĐ",
    capacityLabel: "3 người",
    beddingNote: "1 giường đôi + 1 giường đơn · 3 người lớn",
    bookingNote: "Xác nhận giá theo ngày và tình trạng phòng trống qua lễ tân",
    images: [
      { src: `${basePath}/deluxe-triple-01.png`, alt: "Phòng Deluxe Triple", width: 960, height: 720, caption: "Deluxe Triple · Không gian phòng" },
      { src: `${basePath}/deluxe-triple-02.png`, alt: "Giường trong phòng Deluxe Triple", width: 960, height: 720, caption: "Deluxe Triple · Giường đôi và giường đơn" },
      { src: `${basePath}/deluxe-triple-03.png`, alt: "Góc phòng Deluxe Triple", width: 960, height: 720, caption: "Deluxe Triple · Góc phòng" },
      { src: `${basePath}/deluxe-triple-04.png`, alt: "Chi tiết phòng Deluxe Triple", width: 960, height: 720, caption: "Deluxe Triple · Chi tiết nội thất" },
    ],
  },
  {
    slug: "family-room",
    name: "Family Room",
    summary: "Phòng gia đình có ban công, hướng thành phố, diện tích 35 m².",
    viewLabel: "Ban công · Hướng thành phố",
    areaLabel: "35 m²",
    bedLabel: "2 giường đôi",
    priceLabel: "750.000 VNĐ",
    capacityLabel: "4 người",
    beddingNote: "2 giường đôi · 4 người lớn",
    bookingNote: "Xác nhận giá theo ngày và tình trạng phòng trống qua lễ tân",
    images: [
      { src: `${basePath}/family-01.png`, alt: "Phòng Family Room tại Túi Ba Gang Central Hotel", width: 960, height: 720, caption: "Family Room · Không gian phòng" },
      { src: `${basePath}/family-02.png`, alt: "Hai giường trong Family Room", width: 960, height: 720, caption: "Family Room · 2 giường đôi" },
      { src: `${basePath}/family-03.png`, alt: "Góc phòng Family Room", width: 960, height: 720, caption: "Family Room · Góc phòng" },
      { src: `${basePath}/family-04.png`, alt: "Ban công hướng thành phố của Family Room", width: 960, height: 720, caption: "Family Room · Ban công hướng thành phố" },
    ],
  },
];

export function findRoom(slug: string) {
  return rooms.find((room) => room.slug === slug || `${room.slug}-mau` === slug);
}
