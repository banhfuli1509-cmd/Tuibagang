import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/app/json-ld";
import { faqItems } from "@/lib/faq";
import { hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Câu hỏi thường gặp",
  description: "Giải đáp nhanh về vị trí gần chợ Đà Lạt, hạng phòng, cách hỏi giá và tra cứu yêu cầu đặt phòng tại Túi Ba Gang Central Hotel.",
  alternates: { canonical: `${hotel.url}faq/` },
};

export default function FaqPage() {
  return (
    <section className="site-width inner-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />
      <p className="eyebrow">Hỏi đáp</p>
      <h1>Câu hỏi thường gặp</h1>
      <p className="lede">Thông tin nhanh về vị trí, hạng phòng và cách liên hệ trực tiếp với lễ tân.</p>
      <div className="faq-list">
        {faqItems.map((item) => (
          <details className="faq-item" name="tuibagang-faq" key={item.id}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
      <div className="actions">
        <a className="button" href={hotel.phoneHref}>Gọi {hotel.phone}</a>
        <Link className="text-link" href="/lien-he#yeu-cau-dat-phong">Gửi yêu cầu đặt phòng</Link>
      </div>
    </section>
  );
}
