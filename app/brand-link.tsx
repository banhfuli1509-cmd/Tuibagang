"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, type MouseEvent } from "react";
import { hotel } from "@/lib/hotel";

const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "";

export function BrandLink() {
  const router = useRouter();
  const sequence = useRef({ started: 0, count: 0 });

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const now = performance.now();
    if (now - sequence.current.started > 1800 || sequence.current.count === 0) {
      sequence.current = { started: now, count: 0 };
    }
    sequence.current.count += 1;
    if (sequence.current.count === 3) {
      sequence.current.count = 0;
      event.preventDefault();
      router.push("/quan-tri");
    }
  }

  return (
    <Link className="brand" href="/" aria-label={`${hotel.name} — Trang chủ`} onClick={handleClick}>
      <Image src={`${basePath}/tuibagang-avatar.png`} alt="" width={42} height={42} unoptimized />
      <span className="brand-copy">
        <span>Túi Ba Gang</span>
        <span className="brand-subtitle">Central Hotel</span>
      </span>
    </Link>
  );
}
