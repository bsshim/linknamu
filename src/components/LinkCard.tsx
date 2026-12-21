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
      className="block w-full rounded-3xl border border-white/70 bg-white/45 px-6 py-5 text-center shadow-[0_8px_30px_-14px_rgba(150,80,40,0.3)] backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-[0_12px_34px_-14px_rgba(150,80,40,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9895b] motion-safe:hover:-translate-y-px active:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_30px_-14px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      <span className="block text-base font-semibold tracking-tight">{title}</span>
      {description && (
        <span className="mt-1 block text-[0.8125rem] text-[#2b211b]/55 dark:text-[#f3ebe4]/50">
          {description}
        </span>
      )}
    </a>
  );
}
