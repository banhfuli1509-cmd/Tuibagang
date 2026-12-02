import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="site-width inner-page">
      <h1>Không tìm thấy trang</h1>
      <p className="lede">Trang này có thể đã đổi địa chỉ.</p>
      <Link className="button" href="/phong">Xem danh sách phòng</Link>
    </section>
  );
}
