type SampleRoom = {
  slug: string;
  name: string;
  maxGuests: number;
  rateVnd: number;
  summary: string;
  amenities: readonly string[];
};

export const sampleRooms: readonly SampleRoom[] = [
  {
    slug: "phong-doi-mau",
    name: "Phòng đôi mẫu",
    maxGuests: 2,
    rateVnd: 650000,
    summary: "Bố cục minh họa cho hạng phòng dành cho hai khách.",
    amenities: ["Giường đôi", "Phòng tắm riêng"],
  },
  {
    slug: "phong-gia-dinh-mau",
    name: "Phòng gia đình mẫu",
    maxGuests: 4,
    rateVnd: 950000,
    summary: "Bố cục minh họa cho hạng phòng dành cho gia đình hoặc nhóm nhỏ.",
    amenities: ["Hai giường đôi", "Phòng tắm riêng"],
  },
];

const vnd = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export function formatRoomRate(rateVnd: number) {
  return vnd.format(rateVnd);
}
