"use client";

import type { LinkItem } from "@/lib/profile";

export default function LinkCard({ id, title, url, description }: LinkItem) {
  const handleClick = () => {
    // 페이지를 떠나도 전송되도록 sendBeacon 사용
    const body = JSON.stringify({ linkId: id });
    if (!navigator.sendBeacon?.("/api/click", new Blob([body], { type: "application/json" }))) {
      fetch("/api/click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="block w-full rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-green-500 hover:shadow-md active:translate-y-0 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-green-400"
    >
      <span className="block font-semibold">{title}</span>
      {description && (
        <span className="mt-0.5 block text-sm text-zinc-500 dark:text-zinc-400">
          {description}
        </span>
      )}
    </a>
  );
}
