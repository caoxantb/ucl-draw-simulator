import { teamsAtom } from "@/app/store/draw";
import { Team } from "@/app/types/teams";
import { useAtomValue } from "jotai";
import Image from "next/image";

export default function TeamList({
  pot,
  teamList,
  drawType,
}: {
  pot: 1 | 2 | 3 | 4;
  teamList: string[];
  drawType: "order" | "draw";
}) {
  const allTeams = useAtomValue(teamsAtom);

  return (
    <div className="grid grid-cols-3 gap-y-16 gap-x-8 w-[46%]">
      {allTeams[pot]
        .filter((team) => team.pot === Number(pot))
        .map(({ shortName, id, name, association }) => {
          const grayOut =
            teamList.some((team) => team === name) === (drawType === "order");

          return (
            <div
              className="flex flex-col items-center justify-center gap-2"
              key={shortName}
            >
              <Image
                priority
                key={shortName}
                src={`https://img.uefa.com/imgml/TP/teams/logos/700x700/${id}.png`}
                width={80}
                height={80}
                alt={`${shortName} logo`}
                className={!grayOut ? "" : "grayscale"}
              />
              <p
                className={`scroll-m-20 uppercase tracking-wider text-xl ${
                  !grayOut ? "text-white" : "text-gray-500"
                } text-left`}
              >
                {name}
              </p>
              <p
                className={`scroll-m-20 uppercase tracking-wider text-xl ${
                  !grayOut ? "text-white" : "text-gray-500"
                } text-left`}
              >
                ({association})
              </p>
            </div>
          );
        })}
    </div>
  );
}
