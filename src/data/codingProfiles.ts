// Snapshot of the coding profiles, taken from the profiles themselves (via Codolio) on 25 Dec 2026.
// Update the numbers and the badge list here when they change; the section renders from this file.

export type PlatformId = "leetcode" | "hackerrank" | "hackerearth";

export interface Badge {
  platform: PlatformId;
  name: string;
  kind: string;
  /** The badge artwork, as the platform shows it. */
  image: string;
  /** Star rating, when the badge has one. */
  stars?: number;
  /** When the badge was earned, when the platform reports it. */
  earned?: string;
}

export interface Platform {
  id: PlatformId;
  name: string;
  handle: string;
  url: string;
  solved: number;
  caption: string;
  /** Easy / Medium / Hard split, where the platform reports it. */
  split?: { label: string; value: number; tone: "easy" | "medium" | "hard" }[];
  highlights: string[];
}

export const platforms: Platform[] = [
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "zeeshansaeed06",
    url: "https://leetcode.com/u/zeeshansaeed06/",
    solved: 403,
    caption: "data structures and algorithms problems",
    split: [
      { label: "Easy", value: 100, tone: "easy" },
      { label: "Medium", value: 208, tone: "medium" },
      { label: "Hard", value: 95, tone: "hard" },
    ],
    highlights: ["100 Days Badge 2026", "50 Days Badge 2026"],
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    handle: "saeedzeeshan2003",
    url: "https://www.hackerrank.com/profile/saeedzeeshan2003",
    solved: 146,
    caption: "fundamentals problems",
    highlights: ["Problem Solving, 6 stars", "Python, SQL and React, 5 stars"],
  },
  {
    id: "hackerearth",
    name: "HackerEarth",
    handle: "zeeshansaeed",
    url: "https://www.hackerearth.com/@zeeshansaeed/",
    solved: 250,
    caption: "competitive programming problems",
    highlights: ["Master level", "Data Structures, 6 stars"],
  },
];

// Strongest first.
export const badges: Badge[] = [
  { platform: "hackerrank", name: "Problem Solving", kind: "Skill badge", image: "/images/badges/hr-problem-solving.svg", stars: 6 },
  { platform: "hackerearth", name: "Data Structures", kind: "Practice track", image: "/images/badges/he-data-structures.webp", stars: 6, earned: "Dec 2026" },
  { platform: "hackerearth", name: "Master", kind: "Practice level", image: "/images/badges/he-master.webp", earned: "Dec 2026" },
  { platform: "leetcode", name: "100 Days Badge", kind: "2026 annual badge", image: "/images/badges/lc-100-days.webp", earned: "Dec 2026" },
  { platform: "hackerrank", name: "Python", kind: "Skill badge", image: "/images/badges/hr-python.svg", stars: 5 },
  { platform: "hackerrank", name: "SQL", kind: "Skill badge", image: "/images/badges/hr-sql.svg", stars: 5 },
  { platform: "hackerrank", name: "React", kind: "Skill badge", image: "/images/badges/hr-react.svg", stars: 5 },
  { platform: "hackerearth", name: "Algorithms", kind: "Practice track", image: "/images/badges/he-algorithms.webp", stars: 4, earned: "Dec 2026" },
  { platform: "leetcode", name: "50 Days Badge", kind: "2026 annual badge", image: "/images/badges/lc-50-days.webp", earned: "Oct 2026" },
  { platform: "hackerearth", name: "C", kind: "Language badge", image: "/images/badges/he-c.webp", earned: "Dec 2026" },
  { platform: "hackerearth", name: "JavaScript", kind: "Language badge", image: "/images/badges/he-javascript.webp", earned: "Dec 2026" },
];

export const codingStats = {
  bestStreakDays: 41,
  activeDays: 122,
  codolioRank: 2955,
  snapshot: "25 Dec 2026",
};

export const otherProfiles = [
  { name: "Codolio", url: "https://codolio.com/profile/zeeshansaeed06" },
  { name: "TensorTonic", url: "https://www.tensortonic.com/profile/saeedzeeshan2003" },
];
