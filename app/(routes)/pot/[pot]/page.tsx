import Image from "next/image";
import teams from "@/data/ucl.json";
import Link from "next/link";

export default async function DrawPage({
  params,
}: {
  params: Promise<{ pot: 1 | 2 | 3 | 4 }>;
}) {
  const { pot } = await params;

  const potColor = [
    "bg-[#A14FFE]",
    "bg-[#1FE4FE]",
    "bg-[#F77DFB]",
    "bg-[#1EEFE4]",
  ];

  return (
    <div className="relative bg-[url(/png/bg/ucl-bg-2.png)] bg-fixed bg-cover font-champions px-[10%]">
      <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
      <div className="relative z-10 min-h-screen flex flex-col items-center gap-2 py-20">
        <h1
          className={`scroll-m-20 uppercase text-center text-6xl 
                    font-extrabold tracking-tight text-white mb-10`}
        >
          POT {pot}
        </h1>
        <div className="grid gap-x-6 gap-y-6 w-[80%]">
          {teams
            .filter((team) => team.pot === Number(pot))
            .map(
              ({
                shortName,
                association,
                id,
                fullName,
                uefaRanking,
                entry,
              }) => (
                <div
                  className="grid grid-cols-[0.2fr_0.8fr_1fr_2fr_8.8fr_0.2fr] gap-x-4 items-stretch"
                  key={shortName}
                >
                  <div className={`${potColor[pot - 1]}`}></div>

                  <p className="flex items-center justify-center uppercase text-xl text-white bg-[#010B7B]">
                    {uefaRanking}
                  </p>

                  <p className="flex items-center justify-center uppercase text-xl text-white bg-[#010B7B]">
                    {association}
                  </p>

                  <p className="flex items-center justify-center uppercase text-xl text-white bg-[#010B7B]">
                    {entry}
                  </p>

                  <div className="flex items-center gap-4 bg-[#010B7B] px-4 py-1">
                    <Image
                      priority
                      src={`https://img.uefa.com/imgml/TP/teams/logos/700x700/${id}.png`}
                      width={40}
                      height={40}
                      alt={`${shortName} logo`}
                    />
                    <p className="scroll-m-20 uppercase tracking-wider text-xl text-white text-left ">
                      {fullName}
                    </p>
                  </div>

                  <div className={`${potColor[pot - 1]}`}></div>
                </div>
              )
            )}
        </div>
        <Link href={`${pot}/order`}>
          <button
            className="mt-10 bg-[#2E2CE7] text-white text border-2 border-[#2E2CE7] text-2xl px-4 py-2 rounded transition-all duration-300 
                          hover:bg-transparent hover:text-white hover:border-white cursor-pointer"
          >
            Draw Pot {pot}
          </button>
        </Link>
      </div>
    </div>
  );
}
