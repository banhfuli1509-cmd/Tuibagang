const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  sourceLabel: string;
  sourceHref: string;
};

export const galleryItems: readonly GalleryItem[] = [
  {
    id: "quay-le-tan",
    src: `${basePath}/a10-anh-2026-10-08.jpg`,
    alt: "Quầy lễ tân Túi Ba Gang Central Hotel tại Đà Lạt",
    width: 640,
    height: 427,
    caption: "Quầy lễ tân Túi Ba Gang Central Hotel",
    sourceLabel: "Nguồn Instagram",
    sourceHref: "https://www.instagram.com/p/DeQyZ_3H-t9/",
  },
  {
    id: "phong-doi",
    src: `${basePath}/a04-fb-phong-giuong-doi.jpg`,
    alt: "Phòng đôi tại Túi Ba Gang Central Hotel với giường đôi gọn gàng",
    width: 480,
    height: 480,
    caption: "Không gian Phòng đôi",
    sourceLabel: "Facebook chính thức",
    sourceHref: "https://www.facebook.com/tuibagang.central/",
  },
  {
    id: "deluxe-family",
    src: `${basePath}/a05-fb-phong-giuong-va-tu.jpg`,
    alt: "Phòng Deluxe Family Room tại Túi Ba Gang Central Hotel với giường và tủ gỗ",
    width: 480,
    height: 480,
    caption: "Không gian Deluxe Family Room",
    sourceLabel: "Facebook chính thức",
    sourceHref: "https://www.facebook.com/tuibagang.central/",
  },
  {
    id: "chi-tiet-phong",
    src: `${basePath}/a03-fb-phong-cua-kinh-gach.jpg`,
    alt: "Góc phòng với cửa kính lớn và mảng tường gạch tại Túi Ba Gang Central Hotel",
    width: 480,
    height: 480,
    caption: "Chi tiết cửa kính và mảng tường gạch",
    sourceLabel: "Facebook chính thức",
    sourceHref: "https://www.facebook.com/tuibagang.central/",
  },
  {
    id: "ho-xuan-huong",
    src: `${basePath}/ho-xuan-huong.webp`,
    alt: "Cảnh Hồ Xuân Hương ở trung tâm Đà Lạt gần khách sạn",
    width: 1440,
    height: 1080,
    caption: "Hồ Xuân Hương, trung tâm Đà Lạt",
    sourceLabel: "Ảnh Diane Selwyn",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Xuan_Huong_Lake_05.jpg",
  },
];
