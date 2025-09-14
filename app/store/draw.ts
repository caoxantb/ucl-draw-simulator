import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

import { Team } from "@/app/types/teams";
import teams from "@/data/ucl.json";
import { LinkedList } from "../utils/linkedList";

const orderAtom = atomWithStorage<{
  1: string[];
  2: string[];
  3: string[];
  4: string[];
}>(
  "order",
  {
    1: [],
    2: [],
    3: [],
    4: [],
  },
  undefined,
  { getOnInit: true }
);

const remainingTeamsAtom = atom<{
  [key in 1 | 2 | 3 | 4]: string[];
}>((get) => {
  const order = get(orderAtom);
  const allTeams = get(teamsAtom);

  const remaining: { [key in 1 | 2 | 3 | 4]: string[] } = {
    1: [],
    2: [],
    3: [],
    4: [],
  };

  ([1, 2, 3, 4] as const).forEach((pot) => {
    remaining[pot] = allTeams[pot]
      .map((team) => team.name)
      .filter((team) => !order[pot].some((o) => o === team));
  });

  return remaining;
});

const teamsAtom = atomWithStorage<{
  [key in 1 | 2 | 3 | 4]: Team[];
}>(
  "teams",
  teams.reduce(
    (acc: { [key in 1 | 2 | 3 | 4]: Team[] }, team) => {
      const pot = team.pot as 1 | 2 | 3 | 4;

      acc[pot] = [
        ...acc[pot],
        {
          ...team,
          homeOpponents: {
            1: undefined,
            2: undefined,
            3: undefined,
            4: undefined,
          },
          awayOpponents: {
            1: undefined,
            2: undefined,
            3: undefined,
            4: undefined,
          },
          assocCount: {},
          possibleHomeOpponents: { 1: [], 2: [], 3: [], 4: [] },
          possibleAwayOpponents: { 1: [], 2: [], 3: [], 4: [] },
        },
      ];

      return acc;
    },
    {
      1: [],
      2: [],
      3: [],
      4: [],
    }
  )
);

const defaultList = LinkedList.fromArray(["/pot/1"]);
const isBrowser = typeof window !== "undefined";

const pathsAtom = atomWithStorage<LinkedList<string>>(
  "paths",
  defaultList,
  {
    getItem: (key: string) => {
      if (!isBrowser) return defaultList;
      const raw = localStorage.getItem(key);
      if (!raw) return defaultList;
      const arr = JSON.parse(raw);
      return LinkedList.fromArray<string>(arr);
    },
    setItem: (key: string, list: LinkedList<string>) => {
      if (isBrowser) {
        localStorage.setItem(key, JSON.stringify(list.toArray()));
      }
    },
    removeItem: (key: string) => {
      if (isBrowser) {
        localStorage.removeItem(key);
      }
    },
  },
  { getOnInit: true }
);

export { orderAtom, remainingTeamsAtom, teamsAtom, pathsAtom };
