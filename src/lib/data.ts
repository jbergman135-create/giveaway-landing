export type Giveaway = {
  id: string;
  title: string;
  endsAt: string;
  entries: number;
};

export const giveaways: Giveaway[] = [
  { id: "spotify", title: "Win Spotify Premium", endsAt: "2026-05-01", entries: 12904 },
  { id: "amazon", title: "Win Amazon Gift Card", endsAt: "2026-05-04", entries: 8421 },
  { id: "airpods", title: "Win AirPods Pro 2", endsAt: "2026-05-10", entries: 15332 },
  { id: "ubereats", title: "Win Uber Eats", endsAt: "2026-05-12", entries: 6932 },
  { id: "ps5", title: "Win PS5 Bundle", endsAt: "2026-05-20", entries: 22110 },
  { id: "watch", title: "Win Apple Watch", endsAt: "2026-05-24", entries: 9044 },
];

export const stats = {
  participants: 12000,
  satisfactionPct: 98,
  activeGiveaways: 13,
};

