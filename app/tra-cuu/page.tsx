import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LookupForm } from "./lookup-form";

export const metadata: Metadata = {
  title: "Tra cứu đặt phòng",
  description: "Tra cứu tình trạng yêu cầu đặt phòng tại Túi Ba Gang Central Hotel.",
  robots: { index: false, follow: false },
};

export default function BookingLookupPage() {
  return (
    <section className="site-width inner-page">
      <h1>Tra cứu đặt phòng</h1>
      <div className="detail-panel">
        <Suspense fallback={<p>Đang tải biểu mẫu tra cứu...</p>}>
          <LookupForm />
        </Suspense>
        <div className="actions">
          <Link className="text-link" href="/lien-he#yeu-cau-dat-phong">Tạo yêu cầu đặt phòng</Link>
        </div>
      </div>
    </section>
  );
}
