import type { Metadata } from "next";
import { hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Vị trí & Đà Lạt",
  description: "Khách sạn trung tâm Đà Lạt trên đường 3 Tháng 2, cách chợ Đà Lạt khoảng 200–300 m.",
  alternates: { canonical: `${hotel.url}vi-tri/` },
};

export default function LocationPage() {
  return (
    <section className="site-width inner-page">
      <h1>Vị trí &amp; Đà Lạt</h1>
      <p className="lede">Từ khách sạn trên đường 3 Tháng 2, bạn chỉ cần đi bộ khoảng 200–300 m (3–5 phút) đến chợ Đà Lạt.</p>
      <p>{hotel.address}</p>
      <ul className="amenity-list">
        <li>Chợ Đà Lạt và chợ đêm Đà Lạt: khoảng 200–300 m.</li>
        <li>Khu Hòa Bình và Hồ Xuân Hương: gần khách sạn, thuận tiện đi bộ.</li>
        <li>Quảng trường Lâm Viên: xem lộ trình và khoảng cách theo tuyến trên bản đồ.</li>
      </ul>
      <div className="actions"><a className="text-link" href={hotel.maps}>Xem đường đi trên Google Maps</a><a className="button" href={hotel.phoneHref}>Đặt phòng</a></div>
      <iframe className="hotel-map" title="Vị trí Túi Ba Gang Central Hotel trên Google Maps" loading="lazy" src={hotel.mapEmbed} />
    </section>
  );
}
