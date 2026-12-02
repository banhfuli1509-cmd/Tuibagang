import Image from "next/image";
import Link from "next/link";
import { hotel } from "@/lib/hotel";

export default function HomePage() {
  return (
    <>
      <section className="site-width hero">
        <div className="hero-copy">
          <p className="eyebrow">Lưu trú tại Đà Lạt</p>
          <h1>Một điểm dừng giữa lòng Đà Lạt</h1>
          <p className="lede">Từ Túi Ba Gang Central Hotel, bạn có thể đi bộ đến chợ Đà Lạt, khu Hòa Bình và Hồ Xuân Hương.</p>
          <div className="actions">
            <Link className="button" href="/phong">Xem phòng</Link>
            <Link className="text-link" href="/lien-he">Liên hệ khách sạn <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-logo">
            <Image src={`${process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ""}/tui-ba-gang-logo.png`} alt={hotel.name} width={960} height={960} sizes="(max-width: 52rem) 80vw, 430px" preload />
          </div>
        </div>
      </section>
      <section className="location-strip">
        <div className="site-width location-inner">
          <div>
            <h2>Cách chợ Đà Lạt khoảng 200 m</h2>
            <p>{hotel.address}</p>
          </div>
          <Link className="text-link" href="/gioi-thieu">Tìm hiểu vị trí <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
