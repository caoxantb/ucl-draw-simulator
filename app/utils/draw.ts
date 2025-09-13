import { Team } from "../types/teams";
import { LinkedList } from "./linkedList";

export const shuffle = (array: string[]) => {
  const newArray = array.slice(); // create a shallow copy
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const cloneAdj = (adj: { [key: string]: string[] }) => {
  const copy: { [key: string]: string[] } = {};
  for (let k in adj) copy[k] = [...adj[k]];
  return copy;
};

const commit = (adj: { [key: string]: string[] }, a: string, b: string) => {
  adj[a] = [b]; // fix a -> b
  for (let x in adj) {
    if (x !== a) {
      adj[x] = adj[x].filter((y) => y !== b);
    }
  }
};

const getSubsets = (arr: string[], maxSize = arr.length) => {
  const results = [];
  const n = arr.length;
  for (let mask = 1; mask < 1 << n; mask++) {
    const subset = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(arr[i]);
    }
    if (subset.length <= maxSize) results.push(subset);
  }
  return results;
};

const hallCheck = (adj: { [key: string]: string[] }) => {
  const teams = Object.keys(adj);
  const subsets = getSubsets(teams, teams.length);

  for (let subset of subsets) {
    const union = new Set();
    for (let t of subset) adj[t].forEach((x) => union.add(x));

    if (union.size < subset.length) return false;
  }

  return true;
};

export const getSafeCandidates = (
  teams: Team[],
  a: string,
  opponentPot: 1 | 2 | 3 | 4,
  homeAwayStatus: string
) => {
  let adj = teams.reduce((acc: { [key: string]: string[] }, team) => {
    const opponentType =
      homeAwayStatus === "H" ? "homeOpponents" : "awayOpponents";
    const possibleOpponentType =
      homeAwayStatus === "H"
        ? "possibleHomeOpponents"
        : "possibleAwayOpponents";

    acc[team.name] = team[possibleOpponentType][opponentPot];

    return acc;
  }, {});

  const candidates = adj[a];

  const safe = [];

  for (let c of candidates) {
    let testAdj = cloneAdj(adj);

    testAdj = Object.fromEntries(
      Object.entries(testAdj).filter(
        ([_, value]) => !(Array.isArray(value) && value.length === 0)
      )
    );

    commit(testAdj, a, c);

    if (hallCheck(testAdj)) {
      safe.push(c);
    }
  }

  return safe;
};

export const calculatePossibleOpponents = (
  allTeams: { [key in 1 | 2 | 3 | 4]: Team[] },
  currentPot: 1 | 2 | 3 | 4
): { [key in 1 | 2 | 3 | 4]: Team[] } => {
  return {
    ...allTeams,
    [currentPot]: allTeams[currentPot].map((team) => {
      const possibleHomeOpponents: { [key in 1 | 2 | 3 | 4]: string[] } = {
        1: [],
        2: [],
        3: [],
        4: [],
      };
      const possibleAwayOpponents: { [key in 1 | 2 | 3 | 4]: string[] } = {
        1: [],
        2: [],
        3: [],
        4: [],
      };

      for (const [idx, teamsInPot] of Object.entries(allTeams)) {
        const potIdx = Number(idx) as 1 | 2 | 3 | 4;

        for (const otherTeam of teamsInPot) {
          if (
            team.association === otherTeam.association ||
            team.assocCount[otherTeam.association] === 2 ||
            otherTeam.assocCount[team.association] === 2 ||
            team.homeOpponents[potIdx] === otherTeam.name ||
            team.awayOpponents[potIdx] === otherTeam.name
          )
            continue;

          if (
            team.homeOpponents[potIdx] === undefined &&
            otherTeam.awayOpponents[currentPot] === undefined
          ) {
            possibleHomeOpponents[potIdx].push(otherTeam.name);
          }
          if (
            team.awayOpponents[potIdx] === undefined &&
            otherTeam.homeOpponents[currentPot] === undefined
          ) {
            possibleAwayOpponents[potIdx].push(otherTeam.name);
          }
        }
      }

      return {
        ...team,
        possibleHomeOpponents,
        possibleAwayOpponents,
      };
    }),
  };
};

export const createFixture = (
  allTeams: { [key in 1 | 2 | 3 | 4]: Team[] },
  team: Team,
  opponent: Team,
  currentTeamPot: 1 | 2 | 3 | 4,
  opponentTeamPot: 1 | 2 | 3 | 4,
  homeAwayStatus: string
) => {
  const opponentType =
    homeAwayStatus === "H" ? "homeOpponents" : "awayOpponents";

  const newOpponents = {
    ...team[opponentType],
    [opponentTeamPot]: opponent.name,
  };

  const newAssocCount = {
    ...team.assocCount,
    [opponent.association]: (team.assocCount[opponent.association] || 0) + 1,
  };

  const updatedTeam: Team = {
    ...team,
    [opponentType]: newOpponents,
    assocCount: newAssocCount,
  };

  return {
    ...allTeams,
    [currentTeamPot]: allTeams[currentTeamPot].map((t) =>
      t.name === team.name ? updatedTeam : t
    ),
  };
};

export const generateDrawPaths = (
  currentDrawPaths: LinkedList<string>,
  teams: string[],
  currentPot: number
) => {
  const homeAway = ["H", "A"];

  const newPaths = currentDrawPaths.clone();

  for (let otherPot = currentPot; otherPot <= 4; otherPot++) {
    for (const ha of homeAway) {
      if (otherPot === currentPot && ha === "A") continue;
      for (const team of teams) {
        newPaths.append(`/pot/${currentPot}/draw/${team}-${otherPot}-${ha}`);
      }
    }
  }

  return newPaths;
};
