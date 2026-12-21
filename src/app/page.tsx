import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/lib/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 px-4 py-10 dark:bg-zinc-950 sm:py-16">
      <main className="relative flex w-full max-w-md flex-col items-center">
        <div className="absolute right-0 top-0">
          <ThemeToggle />
        </div>

        <Profile name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-8 flex w-full flex-col gap-4">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>

        <footer className="mt-12 text-xs text-zinc-400 dark:text-zinc-600">
          🌳 링크나무
        </footer>
      </main>
    </div>
  );
}
