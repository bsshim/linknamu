import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/lib/profile";

export default function Home() {
  return (
    <div className="relative isolate flex flex-1 justify-center px-6 pb-12 pt-16 sm:px-8 sm:pt-24">
      {/* 배경: 크림 → 연살구 그라데이션 + 은은한 빛 번짐 (글래스 카드가 비쳐 보일 바탕) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-[#fff8ef] via-[#fdeee2] to-[#f9dcc8] dark:from-[#1a1411] dark:via-[#1f1713] dark:to-[#2a1c15]" />
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#ffd9b8]/60 blur-3xl dark:bg-[#7a4128]/25" />
        <div className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-[#ffc9b0]/45 blur-3xl dark:bg-[#5e3322]/25" />
        <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-[#ffe7c7]/60 blur-3xl dark:bg-[#4a2d1e]/30" />
      </div>

      <main className="relative flex w-full max-w-[26rem] flex-col items-center">
        <div className="absolute -top-8 right-0 sm:-top-12">
          <ThemeToggle />
        </div>

        <Profile name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-12 flex w-full flex-col gap-4 sm:gap-5">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>

        <footer className="mt-16 text-xs tracking-wide text-[#2b211b]/35 dark:text-[#f3ebe4]/30">
          🌳 링크나무
        </footer>
      </main>
    </div>
  );
}
