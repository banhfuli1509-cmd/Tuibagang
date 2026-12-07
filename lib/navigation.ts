export type NavItem = {
  href: string;
  label: string;
};

export const primaryNavItems: readonly NavItem[] = [
  { href: "/phong", label: "Phòng" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/thu-vien", label: "Thư viện" },
  { href: "/vi-tri", label: "Vị trí" },
  { href: "/tien-nghi", label: "Tiện nghi" },
  { href: "/faq", label: "Hỏi đáp" },
  { href: "/lien-he", label: "Liên hệ" },
  { href: "/tra-cuu", label: "Tra cứu" },
];
