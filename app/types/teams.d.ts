export type Team = {
  id: string;
  entry: string;
  uefaRanking: number;
  name: string;
  fullName: string;
  shortName: string;
  pot: number;
  association: string;
  homeOpponents: { [key in 1 | 2 | 3 | 4]: string | undefined };
  awayOpponents: { [key in 1 | 2 | 3 | 4]: string | undefined };
  assocCount: { [key: string]: number };
  possibleHomeOpponents: { [key in 1 | 2 | 3 | 4]: string[] };
  possibleAwayOpponents: { [key in 1 | 2 | 3 | 4]: string[] };
};
