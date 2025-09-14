import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative bg-[url(/png/bg/ucl-bg-4.png)] bg-fixed bg-cover font-champions px-[10%]">
      <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>
      <div className="relative z-10 min-h-screen flex flex-col items-center gap-2 py-52">
        <Image
          priority
          src="/png/logo/ucl-logo-white.png"
          width={320}
          height={320}
          alt="UEFA Champions League Logo"
        />
        <h1 className="scroll-m-20 uppercase text-center text-6xl font-extrabold tracking-tight text-white">
          2025/26 UEFA Champions League Draw
        </h1>
        <Link href="/teams">
          <button
            className="mt-10 bg-[#2E2CE7] text-white text border-2 border-[#2E2CE7] text-2xl px-4 py-2 rounded transition-all duration-300 
                          hover:bg-transparent hover:text-white hover:border-white cursor-pointer"
          >
            Start
          </button>
        </Link>
      </div>
    </div>
  );
}
