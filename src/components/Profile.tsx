import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 겹친 그림자로 살짝 떠 있는 입체감 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-14px_rgba(150,80,40,0.45),0_4px_10px_-4px_rgba(150,80,40,0.2)] ring-1 ring-white/80 dark:bg-white/10 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)] dark:ring-white/10">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={128}
          height={128}
          priority
          className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
        />
      </div>
      <h1 className="mt-6 text-[1.625rem] font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed text-[#2b211b]/65 dark:text-[#f3ebe4]/60">
        {bio}
      </p>
    </section>
  );
}
