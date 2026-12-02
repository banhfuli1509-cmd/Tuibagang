import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { hotel } from "@/lib/hotel";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Túi Ba Gang Central Hotel | Khách sạn trung tâm Đà Lạt gần chợ",
    template: "%s | Túi Ba Gang",
  },
  description:
    "Túi Ba Gang Central Hotel ở trung tâm Đà Lạt, cách chợ 400 m, khoảng 6 phút đi bộ theo Google Maps. Gọi 02633 837 837 để hỏi phòng trống và đặt trực tiếp.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <a className="skip-link" href="#noi-dung">Đến nội dung chính</a>
        <header className="site-header">
          <div className="site-width header-inner">
            <Link className="brand" href="/" aria-label={`${hotel.name} — Trang chủ`}>
              <span>Túi Ba Gang</span>
              <span className="brand-subtitle">Central Hotel</span>
            </Link>
            <nav className="site-nav" aria-label="Điều hướng chính">
              <Link href="/phong">Phòng</Link>
              <Link href="/gioi-thieu">Giới thiệu</Link>
              <Link href="/vi-tri">Vị trí</Link>
              <Link href="/tien-nghi">Tiện nghi</Link>
              <Link href="/lien-he">Liên hệ</Link>
            </nav>
            <a className="button button-header" href={hotel.phoneHref}>Đặt phòng</a>
          </div>
        </header>
        <main id="noi-dung" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="site-width footer-inner">
            <div>
              <p className="footer-name">{hotel.name}</p>
              <p>{hotel.address}</p>
            </div>
            <div className="footer-links">
              <a href={hotel.phoneHref}>{hotel.phone}</a>
              <a href={hotel.facebook}>Facebook chính thức</a>
              <a href={hotel.maps}>Google Maps</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
