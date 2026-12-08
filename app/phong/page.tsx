import type { Metadata } from "next";
import { RoomCards } from "@/app/room-cards";
import { buildLocaleAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Hạng phòng",
  description: "Tìm lựa chọn phòng tại Túi Ba Gang Central Hotel gần chợ Đà Lạt. Gọi 02633 837 837 để hỏi phòng trống và giá.",
  alternates: buildLocaleAlternates("root", "phong"),
};

export default function RoomsPage() {
  return (
    <section className="site-width inner-page">
      <h1>Hạng phòng</h1>
      <p className="lede">Lễ tân sẽ xác nhận sức chứa, giá và phòng trống theo ngày lưu trú.</p>
      <RoomCards heading="h2" />
    </section>
  );
}
