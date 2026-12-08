"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { hotel } from "@/lib/hotel";

/** Thanh liên hệ nhanh cố định ở đáy màn hình trên thiết bị di động (< 768 px). */
export function QuickContactBar() {
  const pathname = usePathname() || "/";

  // Ẩn trên trang quản trị để không cản thao tác xử lý đơn của lễ tân.
  if (pathname.includes("/quan-tri")) {
    return null;
  }

  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  const bookingHref = isEn ? "/en/lien-he#yeu-cau-dat-phong" : "/lien-he#yeu-cau-dat-phong";

  return (
    <nav
      className="quick-contact-bar"
      aria-label={isEn ? "Quick booking contact" : "Liên hệ đặt phòng nhanh"}
    >
      <a className="quick-contact-action" href={hotel.bookingPhoneHref}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>{isEn ? "Call" : "Gọi"}</span>
      </a>

      <a
        className="quick-contact-action"
        href={hotel.quickMessageHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H9l-5 4V5.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>{isEn ? "Message" : "Nhắn"}</span>
      </a>

      <Link className="quick-contact-action quick-contact-book" href={bookingHref}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span>{isEn ? "Book" : "Đặt phòng"}</span>
      </Link>
    </nav>
  );
}
