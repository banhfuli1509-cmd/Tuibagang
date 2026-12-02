export const rooms = [
  {
    slug: "phong-doi",
    name: "Phòng đôi",
    summary: "Liên hệ để hỏi lựa chọn phòng cho hai khách.",
  },
  {
    slug: "phong-gia-dinh",
    name: "Deluxe Family Room",
    summary: "Liên hệ để hỏi lựa chọn phòng cho gia đình hoặc nhóm nhỏ.",
  },
] as const;

export function findRoom(slug: string) {
  return rooms.find((room) => room.slug === slug || `${room.slug}-mau` === slug);
}
