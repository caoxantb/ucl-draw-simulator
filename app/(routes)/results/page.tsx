"use client";

import { teamsAtom } from "@/app/store/draw";
import { useAtomValue } from "jotai";
import Image from "next/image";
import { Fragment } from "react";

export default function ResultPage() {
  const teams = useAtomValue(teamsAtom);

  const potColor = [
    "bg-[#A14FFE]",
    "bg-[#1FE4FE]",
    "bg-[#F77DFB]",
    "bg-[#1EEFE4]",
  ];

  const rows: {
    colSpan?: string;
    rowSpan?: string;
    text: string;
    isJustifyCenter?: boolean;
    backgroundColor: string;
    imageId?: string;
  }[] = [
    {
      colSpan: "col-span-3",
      rowSpan: "row-span-2",
      text: "Teams",
      isJustifyCenter: true,
      backgroundColor: "bg-[#010B7B]",
    },
    ...[1, 2, 3, 4].map((p, i) => ({
      colSpan: "col-span-2",
      text: `Pot ${p}`,
      isJustifyCenter: true,
      backgroundColor: potColor[i],
    })),
    ...[1, 2, 3, 4].flatMap((_, i) => [
      { text: "H", isJustifyCenter: true, backgroundColor: potColor[i] },
      { text: "A", isJustifyCenter: true, backgroundColor: potColor[i] },
    ]),
    ...([1, 2, 3, 4] as const).flatMap((pot) => [
      ...teams[pot].flatMap(({ name, id, homeOpponents, awayOpponents }) => [
        {
          colSpan: "col-span-3",
          imageId: id,
          text: name,
          backgroundColor: "bg-[#010B7B]",
        },
        ...([1, 2, 3, 4] as const).flatMap((p) => {
          const tHome = teams[p].find((t) => t.name === homeOpponents[p]);
          const tAway = teams[p].find((t) => t.name === awayOpponents[p]);

          return [
            {
              text: tHome?.shortName || "",
              imageId: tHome?.id,
              backgroundColor: "bg-[#010B7B]",
            },
            {
              text: tAway?.shortName || "",
              imageId: tAway?.id,
              backgroundColor: "bg-[#010B7B]",
            },
          ];
        }),
      ]),
    ]),
  ];

  return (
    <div className="grid mt-10 items-center gap-4 w-full">
      <h1 className="scroll-m-20 mb-8 uppercase text-center text-6xl font-extrabold tracking-tight text-white">
        Draw Results
      </h1>
      <div className="grid grid-cols-11 gap-3 tracking-tight">
        {rows.map(
          ({
            colSpan,
            rowSpan,
            text,
            isJustifyCenter,
            backgroundColor,
            imageId,
          }) => (
            <Fragment>
              <div
                className={`flex ${colSpan ? colSpan : ""} ${
                  rowSpan ? rowSpan : ""
                } items-center ${
                  isJustifyCenter ? "justify-center" : ""
                } gap-4 ${backgroundColor} px-4 py-1`}
              >
                {imageId && (
                  <Image
                    priority
                    src={`https://img.uefa.com/imgml/TP/teams/logos/700x700/${imageId}.png`}
                    width={40}
                    height={40}
                    alt={`${text} logo`}
                  />
                )}
                <p className="scroll-m-20 uppercase tracking-wider text-xl text-white text-left ">
                  {text}
                </p>
              </div>
            </Fragment>
          )
        )}
      </div>
    </div>
  );
}
