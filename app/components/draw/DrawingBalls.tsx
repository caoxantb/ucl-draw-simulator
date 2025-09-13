"use client";
import { pathsAtom } from "@/app/store/draw";
import { useAtom, useAtomValue } from "jotai";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface DrawingBallsProps {
  src: string;
  n?: number;
  radius?: number;
  size?: number;
  spinDuration?: number; // seconds to spin before stopping
  nextPath: string;
  pickTeams: (idx: number) => void;
  shuffleTeams: () => void;
  setSheetOpen?: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function DrawingBalls({
  src,
  n = 9,
  radius = 200,
  size = 800,
  spinDuration = 1,
  pickTeams,
  setSheetOpen,
  shuffleTeams,
  nextPath,
}: DrawingBallsProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const groupRef = useRef<SVGGElement | null>(null);
  const [spinning, setSpinning] = useState(true);

  const spinCircle = () => {
    if (!groupRef.current) return;
    const group = groupRef.current;

    // remove class if spinning to retrigger
    group.classList.remove("animate-spin");
    // force reflow so animation restarts

    group.classList.add("animate-spin");
    group.style.animationDuration = "1s";

    setSpinning(true);

    shuffleTeams();

    // stop after spinDuration
    setTimeout(() => {
      group.classList.remove("animate-spin");
      setSpinning(false);
    }, spinDuration * 1000);
  };

  useEffect(() => {
    if (!src || !svgRef.current) return;

    fetch(src)
      .then((res) => res.text())
      .then((svgContent) => {
        const svgNS = "http://www.w3.org/2000/svg";
        const canvas = svgRef.current!;
        canvas.innerHTML = "";

        const rotatingGroup = document.createElementNS(svgNS, "g");
        rotatingGroup.setAttribute("class", "origin-center");
        canvas.appendChild(rotatingGroup);
        groupRef.current = rotatingGroup;

        for (let i = 0; i < n; i++) {
          const g = document.createElementNS(svgNS, "g");
          g.setAttribute(
            "transform",
            `translate(${size / 2},${size / 2}) rotate(${
              (360 / n) * i
            }) translate(${radius},0)`
          );

          g.setAttribute("data-index", i.toString());
          g.classList.add("draw-ball");

          g.innerHTML = svgContent;
          rotatingGroup.appendChild(g);
        }

        canvas.addEventListener("click", (e) => {
          const balls =
            rotatingGroup.querySelectorAll<SVGGElement>(".draw-ball");

          balls.forEach((g) => {
            const rect = g.getBoundingClientRect();
            if (
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom
            ) {
              const idx = g.getAttribute("data-index");
              if (idx) pickTeams(Number(idx));
            }
          });
        });

        canvas.addEventListener("mousemove", (e) => {
          const balls =
            rotatingGroup.querySelectorAll<SVGGElement>(".draw-ball");
          let overBall = false;

          balls.forEach((g) => {
            const rect = g.getBoundingClientRect();
            if (
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom
            ) {
              overBall = true;
              g.querySelectorAll<SVGElement>("*").forEach((child) => {
                child.style.fill = "#2E2CE7";
              });
            } else {
              g.querySelectorAll<SVGElement>("*").forEach((child) => {
                child.style.fill = "white";
              });
            }
          });

          // Set cursor based on whether mouse is over any ball
          document.body.style.cursor = overBall ? "pointer" : "default";
        });

        // Apply rapid spin
        rotatingGroup.classList.add("animate-spin");
        rotatingGroup.style.animationDuration = "1s"; // very fast

        // Stop spin after spinDuration
        setTimeout(() => {
          rotatingGroup.classList.remove("animate-spin");
          setSpinning(false);
        }, spinDuration * 1000);
      });
  }, [src, n, radius, size, spinDuration]);

  return (
    <div className={`relative w-[${size}px] h-[${size}px]`}>
      <svg ref={svgRef} width={size} height={size}></svg>
      <div className="flex flex-col gap-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px]">
        {n > 0 ? (
          <button
            onClick={spinCircle}
            disabled={spinning}
            className="w-full mt-0 bg-[#2E2CE7] text-white border-2 border-[#2E2CE7] text-2xl px-4 py-2 cursor-pointer 
                    rounded transition-all duration-300 hover:bg-transparent hover:text-white hover:border-white
                    disabled:bg-gray-400 disabled:border-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed"
          >
            Swirl the Balls Pot
          </button>
        ) : (
          <Link href={nextPath} className="w-full">
            <button
              className="w-full mt-0 bg-[#3F711A] text-white border-2 border-[#3F711A] text-2xl px-4 py-2 cursor-pointer 
                    rounded transition-all duration-300 hover:bg-transparent hover:text-white hover:border-white
                    disabled:bg-gray-400 disabled:border-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </Link>
        )}
        <button
          onClick={() => setSheetOpen && setSheetOpen(true)}
          className="w-full mt-0 bg-[#F853AF] text-white border-2 border-[#F853AF] text-2xl px-4 py-2 cursor-pointer 
                    rounded transition-all duration-300 hover:bg-transparent hover:text-white hover:border-white
                    disabled:bg-gray-400 disabled:border-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed"
        >
          See Draw Results
        </button>
      </div>
    </div>
  );
}
