export type Account = {
  id: string;
  game: "codm" | "fortnite" | "efootball";
  title: string;
  highlights: string[];
  price: string;
  available: boolean;
};

export const accounts: Account[] = [
  {
    id: "codm-1",
    game: "codm",
    title: "Legendary CODM Account",
    highlights: [
      "Mythic weapons",
      "Legendary rank",
      "Rare skins",
    ],
    price: "$120",
    available: true,
  },
  {
    id: "codm-2",
    game: "codm",
    title: "  TIGANI",
    highlights: [
      "Mythic weapons",
      "Legendary rank",
      "Rare skins",
    ],
    price: "$120",
    available: true,
  },
];