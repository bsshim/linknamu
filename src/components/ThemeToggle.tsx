"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="밝은 화면 / 어두운 화면 전환"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/45 text-base shadow-[0_4px_16px_-8px_rgba(150,80,40,0.35)] backdrop-blur-xl transition duration-300 hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9895b] dark:border-white/10 dark:bg-white/[0.06] dark:hover:bg-white/10"
    >
      {/* 현재 테마는 html의 .dark 클래스로 판단하므로 state가 필요 없음 */}
      <span aria-hidden className="dark:hidden">🌙</span>
      <span aria-hidden className="hidden dark:inline">☀️</span>
    </button>
  );
}
