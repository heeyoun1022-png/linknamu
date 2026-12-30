"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // null이면 DB가 연결되지 않은 상태이므로 클릭 수를 숨깁니다.
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    fetch("/api/clicks")
      .then((response) => response.json())
      .then((data: { counts: Counts | null }) => setCounts(data.counts))
      .catch(() => setCounts(null));
  }, []);

  function handleOpen(id: string) {
    // keepalive: 페이지를 떠나도 요청이 끝까지 전송됩니다.
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((response) => response.json())
      .then((data: { saved?: boolean }) => {
        if (data.saved) setCounts((prev) => prev && { ...prev, [id]: (prev[id] ?? 0) + 1 });
      })
      .catch(() => {});
  }

  return (
    <nav aria-label="링크 목록">
      <ul className="space-y-6">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} count={counts?.[link.id]} onOpen={handleOpen} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
