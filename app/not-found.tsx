import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Không tìm thấy trang",
  description: "Trang bạn đang tìm không tồn tại hoặc đã đổi địa chỉ.",
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return (
    <section className="site-width inner-page">
      <p className="eyebrow">Lỗi 404</p>
      <h1>Không tìm thấy trang</h1>
      <p className="lede">Trang này có thể đã đổi địa chỉ hoặc không còn tồn tại.</p>
      <div className="actions">
        <Link className="button" href="/">Quay về trang chủ</Link>
        <Link className="text-link" href="/phong">Xem hạng phòng</Link>
      </div>
    </section>
  );
}
