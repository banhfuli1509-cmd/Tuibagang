const mapQuery = encodeURIComponent("Túi Ba Gang Central Hotel, 63A Ba Tháng Hai, Đà Lạt");
const marketQuery = encodeURIComponent("Chợ Đà Lạt, Đà Lạt");
const pagesBasePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH;
const normalizedBasePath = pagesBasePath !== undefined
  ? `${pagesBasePath.replace(/\/+$/, "")}/`
  : "/Tuibagang/";

const zaloUrl = process.env.NEXT_PUBLIC_ZALO_URL?.trim() ?? "";

export const hotel = {
  name: "Túi Ba Gang Central Hotel",
  address: "63A–63B đường Ba Tháng Hai, Phường Xuân Hương, Đà Lạt",
  phone: "02633 837 837",
  phoneHref: "tel:02633837837",
  bookingPhone: "0395 561 561",
  bookingPhoneHref: "tel:0395561561",
  facebook: "https://www.facebook.com/TuiBaGangDaLatt/",
  zaloUrl,
  // Ưu tiên Zalo OA khi đã cấu hình, mặc định dẫn về fanpage Facebook chính thức.
  quickMessageHref: zaloUrl || "https://www.facebook.com/TuiBaGangDaLatt/",
  url: `https://banhfuli1509-cmd.github.io${normalizedBasePath}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  walkingRouteMarket: `https://www.google.com/maps/dir/?api=1&origin=${mapQuery}&destination=${marketQuery}&travelmode=walking`,
  mapEmbed: `https://maps.google.com/maps?q=${mapQuery}&output=embed`,
  reviews: "https://www.google.com.vn/travel/hotels/entity/CgoIkPz18MC3zMxgEAE",
};
