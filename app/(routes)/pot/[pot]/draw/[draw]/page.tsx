"use client";

import DrawingBalls from "@/app/components/draw/DrawingBalls";
import PotResultSheet from "@/app/components/draw/PotResultSheet";
import TeamDialog from "@/app/components/draw/TeamDialog";
import TeamList from "@/app/components/draw/TeamList";
import { pathsAtom, teamsAtom } from "@/app/store/draw";
import {
  calculatePossibleOpponents,
  createFixture,
  getSafeCandidates,
  shuffle,
} from "@/app/utils/draw";
import { useAtom, useAtomValue } from "jotai";
import { useState, use, useEffect } from "react";

export default function PotDrawSingleTeam({
  params,
}: {
  params: Promise<{ pot: 1 | 2 | 3 | 4; draw: string }>;
}) {
  const { pot, draw } = use(params);
  const [teamName, opponentPotStr, homeAwayStatus] = draw.split("-") as [
    string,
    `${1 | 2 | 3 | 4}`,
    string
  ];
  const opponentPot = Number(opponentPotStr) as 1 | 2 | 3 | 4;

  const paths = useAtomValue(pathsAtom);
  const [allTeams, setAllTeams] = useAtom(teamsAtom);
  const [safeCandidates, setSafeCandidates] = useState<string[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [pickedTeam, setPickedTeam] = useState({
    fullName: "",
    association: "",
  });

  const team = allTeams[pot].find((t) => t.shortName === teamName)!;

  const nextPath = paths.find(`/pot/${pot}/draw/${draw}`)?.next?.value || "";

  console.log(safeCandidates);
  console.log(team);

  useEffect(() => {
    setAllTeams((prev) => {
      const newAllTeams = calculatePossibleOpponents(prev, pot);
      const newSafeCandidates = getSafeCandidates(
        newAllTeams,
        pot,
        team?.name || "",
        opponentPot,
        homeAwayStatus
      );
      setSafeCandidates(shuffle(newSafeCandidates));
      return newAllTeams;
    });
  }, []);

  const shuffleTeams = () => {
    setSafeCandidates(shuffle(safeCandidates));
  };

  const pickTeams = (idx: number) => {
    const opponent = allTeams[opponentPot].find(
      (t) => t.name === safeCandidates[idx]
    )!;

    const { fullName, association } = opponent;
    setPickedTeam({ fullName, association });

    setAllTeams((prev) => {
      let updated = createFixture(
        prev,
        team,
        opponent,
        pot,
        opponentPot,
        homeAwayStatus
      );
      updated = createFixture(
        updated,
        opponent,
        team,
        opponentPot,
        pot,
        homeAwayStatus === "H" ? "A" : "H"
      );
      updated = calculatePossibleOpponents(updated, pot);
      return updated;
    });

    setSafeCandidates([]);
    setDialogOpen(true);

    if (homeAwayStatus === "H") console.log(team.name, "vs.", opponent.name);
    else console.log(opponent.name, "vs.", team.name);
  };

  return (
    <>
      <h1 className="scroll-m-20 uppercase text-center text-6xl font-extrabold tracking-tight text-white">
        {team.name}
      </h1>
      <h2 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-white">
        Pot {opponentPot} • {homeAwayStatus === "H" ? "Home" : "Away"}
      </h2>
      <div className="flex justify-between items-center w-full mt-8">
        <TeamList pot={opponentPot} teamList={safeCandidates} drawType="draw" />
        <TeamDialog
          open={dialogOpen}
          setOpen={setDialogOpen}
          team={pickedTeam}
        />
        <DrawingBalls
          src="/svg/draw-ball.svg"
          n={safeCandidates.length}
          radius={150}
          size={700}
          pickTeams={pickTeams}
          shuffleTeams={shuffleTeams}
          nextPath={nextPath}
          setSheetOpen={setSheetOpen}
        />
        <PotResultSheet
          open={sheetOpen}
          setOpen={setSheetOpen}
          teams={allTeams}
          pot={pot}
        />
      </div>
    </>
  );
}
