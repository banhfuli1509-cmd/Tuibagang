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
    id: "khach-san",
    src: `${basePath}/khach-san-01.png`,
    alt: "Mặt tiền khách sạn Túi Ba Gang Central Hotel",
    width: 1200,
    height: 900,
    caption: "Ngoại cảnh khách sạn",
    sourceLabel: "Fanpage chính thức",
    sourceHref: "https://www.facebook.com/profile.php?id=100093616328959",
  },
  {
    id: "sanh",
    src: `${basePath}/sanh-01.png`,
    alt: "Sảnh và khu lễ tân Túi Ba Gang Central Hotel",
    width: 1200,
    height: 900,
    caption: "Sảnh và khu lễ tân",
    sourceLabel: "Fanpage chính thức",
    sourceHref: "https://www.facebook.com/profile.php?id=100093616328959",
  },
  {
    id: "deluxe",
    src: `${basePath}/deluxe-01.png`,
    alt: "Phòng Deluxe tại Túi Ba Gang Central Hotel",
    width: 960,
    height: 720,
    caption: "Hạng phòng Deluxe",
    sourceLabel: "Facebook chính thức",
    sourceHref: "https://www.facebook.com/profile.php?id=100093616328959",
  },
  {
    id: "deluxe-triple",
    src: `${basePath}/deluxe-triple-01.png`,
    alt: "Phòng Deluxe Triple tại Túi Ba Gang Central Hotel",
    width: 960,
    height: 720,
    caption: "Hạng phòng Deluxe Triple",
    sourceLabel: "Facebook chính thức",
    sourceHref: "https://www.facebook.com/profile.php?id=100093616328959",
  },
  {
    id: "family-room",
    src: `${basePath}/family-01.png`,
    alt: "Phòng Family Room tại Túi Ba Gang Central Hotel",
    width: 960,
    height: 720,
    caption: "Hạng phòng Family Room",
    sourceLabel: "Facebook chính thức",
    sourceHref: "https://www.facebook.com/profile.php?id=100093616328959",
  },
];
