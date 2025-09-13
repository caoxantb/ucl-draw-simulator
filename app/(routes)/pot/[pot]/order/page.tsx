"use client";

import DrawingBalls from "@/app/components/draw/DrawingBalls";
import TeamDialog from "@/app/components/draw/TeamDialog";
import TeamList from "@/app/components/draw/TeamList";
import TeamSheet from "@/app/components/draw/TeamSheet";
import {
  orderAtom,
  pathsAtom,
  remainingTeamsAtom,
  teamsAtom,
} from "@/app/store/draw";
import { generateDrawPaths, shuffle } from "@/app/utils/draw";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useState, use, useEffect } from "react";

export default function PotOrderPage({
  params,
}: {
  params: Promise<{ pot: 1 | 2 | 3 | 4 }>;
}) {
  const { pot } = use(params);

  const remainingTeams = useAtomValue(remainingTeamsAtom);
  const [orderedTeams, setOrderedTeams] = useAtom(orderAtom);
  const allTeams = useAtomValue(teamsAtom);
  const [paths, setPaths] = useAtom(pathsAtom);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pickedTeam, setPickedTeam] = useState({
    fullName: "",
    association: "",
  });

  const nextPath = paths.find(`/pot/${pot}`)?.next?.value || "";

  useEffect(() => {
    if (remainingTeams[pot].length === 0) {
      const teamShortNames = orderedTeams[pot].map(
        (team) => allTeams[pot].find((t) => t.name === team)?.shortName || ""
      );

      const endPath = pot < 4 ? `/pot/${Number(pot) + 1}` : "/results";

      if (!paths.find(endPath)) {
        const generatedPaths = generateDrawPaths(paths, teamShortNames, pot);
        generatedPaths.append(pot < 4 ? `/pot/${Number(pot) + 1}` : "/results");

        setPaths(generatedPaths);
      }
    }
  }, [remainingTeams, orderedTeams, pot]);

  const [shuffledTeams, setShuffleTeams] = useState(
    shuffle(remainingTeams[pot])
  );

  const pickTeams = (idx: number) => {
    const pickedTeamData = allTeams[pot].find(
      (team) => team.name === shuffledTeams[idx]
    );

    if (pickedTeamData) {
      const { fullName, association } = pickedTeamData;
      setPickedTeam({ fullName, association });
    }

    setOrderedTeams((prev) => ({
      ...prev,
      [pot]: [...prev[pot], shuffledTeams[idx]],
    }));

    setShuffleTeams(
      shuffle(shuffledTeams.filter((_team, index) => index !== idx))
    );

    setDialogOpen(true);
  };

  const shuffleTeams = () => {
    setShuffleTeams(shuffle(remainingTeams[pot]));
  };

  return (
    <>
      <h1 className="scroll-m-20 uppercase text-center text-6xl font-extrabold tracking-tight text-white">
        POT {pot}
      </h1>
      <div className="flex justify-between items-center w-full mt-8">
        <TeamList pot={pot} teamList={orderedTeams[pot]} drawType="order" />
        <DrawingBalls
          src="/svg/draw-ball.svg"
          n={remainingTeams[pot].length}
          radius={180}
          size={700}
          pickTeams={pickTeams}
          shuffleTeams={shuffleTeams}
          setSheetOpen={setSheetOpen}
          nextPath={nextPath}
        />
        <TeamDialog
          open={dialogOpen}
          setOpen={setDialogOpen}
          team={pickedTeam}
        />
        <TeamSheet
          open={sheetOpen}
          setOpen={setSheetOpen}
          pot={Number(pot)}
          title={`Pot ${pot} order`}
          teams={orderedTeams[pot].flatMap((team) => {
            const found = allTeams[pot].find((t) => t.name === team);
            return found ? [found] : [];
          })}
        />
      </div>
    </>
  );
}
