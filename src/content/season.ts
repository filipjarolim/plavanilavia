import data from "./season.json";

export type Season = typeof data;
export type SeasonTerm = Season["terms"][number];
export type SeasonRow = Season["rows"][number];

export const season: Season = data;
