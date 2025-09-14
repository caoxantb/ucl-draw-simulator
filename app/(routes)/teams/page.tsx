import Image from "next/image";
import teams from "@/data/ucl.json";
import { Fragment } from "react";
import Link from "next/link";

export default function Teams() {
  return (
    <div className="bg-[url(/png/bg/ucl-bg-2.png)] bg-fixed bg-cover font-champions px-[10%]">
      <div className="relative z-10 min-h-screen flex flex-col items-center gap-2 pt-20">
        <h1 className="scroll-m-20 uppercase text-center text-6xl font-extrabold tracking-tight text-white">
          Teams
        </h1>
        <div className="grid grid-cols-10 gap-x-12 gap-y-20 place-items-center mt-12">
          {teams.map(({ shortName, id }, idx) => {
            return (
              <Fragment key={shortName}>
                {idx % 9 === 0 && (
                  <h3 className="uppercase text-center text-2xl font-extrabold tracking-tight text-white">
                    POT {idx / 9 + 1}
                  </h3>
                )}
                <Image
                  priority
                  key={shortName}
                  src={`https://img.uefa.com/imgml/TP/teams/logos/700x700/${id}.png`}
                  width={80}
                  height={80}
                  alt={`${shortName} logo`}
                />
              </Fragment>
            );
          })}
        </div>
        <Link href="/pot/1">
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
