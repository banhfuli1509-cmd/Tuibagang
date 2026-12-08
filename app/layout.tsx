import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { hotel } from "@/lib/hotel";
import { BrandLink } from "./brand-link";
import { LangSwitcher } from "./lang-switcher";
import { MotionProvider } from "./motion-provider";
import { QuickContactBar } from "./quick-contact-bar";
import { SiteNav } from "./site-nav";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

const lora = Lora({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600"],
  variable: "--font-serif",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(hotel.url),
  title: {
    default: "Túi Ba Gang Central Hotel | Khách sạn trung tâm Đà Lạt gần chợ",
    template: "%s | Túi Ba Gang",
  },
  description:
    "Túi Ba Gang Central Hotel ở trung tâm Đà Lạt, cách chợ 400 m, khoảng 6 phút đi bộ theo Google Maps. Gọi lễ tân 02633 837 837 hoặc booking 0395 561 561 để đặt trực tiếp.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: hotel.url,
    siteName: hotel.name,
    title: "Túi Ba Gang Central Hotel | Khách sạn trung tâm Đà Lạt gần chợ",
    description:
      "Khách sạn trung tâm Đà Lạt, cách chợ 400 m (khoảng 6 phút đi bộ theo Google Maps). Gọi lễ tân 02633 837 837 hoặc booking 0395 561 561 để đặt trực tiếp.",
    images: [
      {
        url: `${hotel.url}a10-anh-2026-10-08.jpg`,
        width: 640,
        height: 427,
        alt: hotel.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Túi Ba Gang Central Hotel | Khách sạn trung tâm Đà Lạt gần chợ",
    description:
      "Khách sạn trung tâm Đà Lạt, cách chợ 400 m (khoảng 6 phút đi bộ theo Google Maps). Gọi lễ tân 02633 837 837 hoặc booking 0395 561 561 để đặt trực tiếp.",
    images: [`${hotel.url}a10-anh-2026-10-08.jpg`],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} ${lora.variable}`}>
      <body>
        <a className="skip-link" href="#noi-dung">Đến nội dung chính</a>
        <MotionProvider />
        <header className="site-header">
          <div className="site-width header-inner">
            <BrandLink />
            <SiteNav />
            <div className="header-actions">
              <LangSwitcher />
              <a className="button button-header" href={hotel.phoneHref}>Đặt phòng</a>
            </div>
          </div>
        </header>
        <main id="noi-dung" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="site-width footer-inner">
            <div>
              <p className="footer-name">{hotel.name}</p>
              <p className="footer-address">{hotel.address}</p>
              <p className="footer-home-contact">
                63A–63B đường Ba Tháng Hai · <a href={hotel.phoneHref}>{hotel.phone}</a> · Booking:{" "}
                <a href={hotel.bookingPhoneHref}>{hotel.bookingPhone}</a>
              </p>
            </div>
            <div className="footer-links">
              <Link href="/tra-cuu">Tra cứu đặt phòng</Link>
              <a className="footer-phone" href={hotel.phoneHref}>{hotel.phone}</a>
              <a href={hotel.bookingPhoneHref}>Booking: {hotel.bookingPhone}</a>
              <a href={hotel.facebook}>Facebook chính thức</a>
              <a href={hotel.maps}>Google Maps</a>
            </div>
          </div>
        </footer>
        <QuickContactBar />
      </body>
    </html>
  );
}
