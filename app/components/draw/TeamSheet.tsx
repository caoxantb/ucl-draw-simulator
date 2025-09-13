"use client";

import { Team } from "@/app/types/teams";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import Image from "next/image";

export default function TeamSheet({
  open,
  setOpen,
  pot,
  title,
  teams,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  pot: number;
  title: string;
  teams: Team[];
}) {
  const potColor = [
    "bg-[#A14FFE]",
    "bg-[#1FE4FE]",
    "bg-[#F77DFB]",
    "bg-[#1EEFE4]",
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTitle />
      <SheetContent
        side="right"
        className="bg-[] w-[50%] max-w-none bg-black/80 [&>button]:text-white [&>button]:hover:text-gray-300"
      >
        <div className="grid px-[10%] mt-30 items-center gap-4 w-full">
          <h2 className="scroll-m-20 mb-8 uppercase text-center text-4xl font-extrabold tracking-tight text-white">
            Pot {pot} Order
          </h2>
          {teams.map(({ shortName, association, id, fullName }) => (
            <div
              className="grid grid-cols-[0.5fr_1.75fr_8.75fr] gap-4 items-stretch"
              key={shortName}
            >
              <p
                className={`${
                  potColor[pot - 1]
                } flex items-center justify-center uppercase text-xl text-white`}
              ></p>

              <p className="flex items-center justify-center uppercase text-xl text-white bg-[#010B7B]">
                {association}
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
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
