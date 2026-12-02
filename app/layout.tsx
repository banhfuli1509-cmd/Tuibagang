import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { hotel } from "@/lib/hotel";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Túi Ba Gang Central Hotel | Đà Lạt",
    template: "%s | Túi Ba Gang",
  },
  description:
    "Tìm hiểu Túi Ba Gang Central Hotel, địa chỉ lưu trú gần chợ Đà Lạt, xem hạng phòng và liên hệ đặt phòng trực tiếp qua hotline của khách sạn.",
  robots: { index: false, follow: false },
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
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
