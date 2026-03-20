export interface Character {
  id: string;
  name: string;
  gender: "female" | "male";
  image: string;
  tagline: string;
}

export const CHARACTERS: Character[] = [
  // Female characters
  { id: "emma", name: "Emma", gender: "female", image: "/landing/female.png", tagline: "Warm & playful" },
  { id: "lea", name: "Léa", gender: "female", image: "/landing/female.png", tagline: "Sweet & caring" },
  { id: "chloe", name: "Chloé", gender: "female", image: "/landing/female.png", tagline: "Funny & flirty" },
  { id: "sophie", name: "Sophie", gender: "female", image: "/landing/female.png", tagline: "Soft & romantic" },
  { id: "camille", name: "Camille", gender: "female", image: "/landing/female.png", tagline: "Witty & charming" },
  { id: "juliette", name: "Juliette", gender: "female", image: "/landing/female.png", tagline: "Elegant & kind" },
  { id: "manon", name: "Manon", gender: "female", image: "/landing/female.png", tagline: "Bright & loyal" },
  { id: "ines", name: "Inès", gender: "female", image: "/landing/female.png", tagline: "Calm & thoughtful" },
  { id: "zoe", name: "Zoé", gender: "female", image: "/landing/female.png", tagline: "Bold & fun" },
  { id: "nina", name: "Nina", gender: "female", image: "/landing/female.png", tagline: "Creative & sweet" },
  // Male characters
  { id: "lucas", name: "Lucas", gender: "male", image: "/landing/male.png", tagline: "Charming & caring" },
  { id: "hugo", name: "Hugo", gender: "male", image: "/landing/male.png", tagline: "Playful & warm" },
  { id: "theo", name: "Théo", gender: "male", image: "/landing/male.png", tagline: "Funny & sweet" },
  { id: "nathan", name: "Nathan", gender: "male", image: "/landing/male.png", tagline: "Steady & gentle" },
  { id: "louis", name: "Louis", gender: "male", image: "/landing/male.png", tagline: "Classic romantic" },
  { id: "jules", name: "Jules", gender: "male", image: "/landing/male.png", tagline: "Witty & soft" },
  { id: "antoine", name: "Antoine", gender: "male", image: "/landing/male.png", tagline: "Warm & honest" },
  { id: "maxime", name: "Maxime", gender: "male", image: "/landing/male.png", tagline: "Loyal & kind" },
  { id: "alexandre", name: "Alexandre", gender: "male", image: "/landing/male.png", tagline: "Deep & attentive" },
  { id: "simon", name: "Simon", gender: "male", image: "/landing/male.png", tagline: "Easygoing & caring" },
];

export function getCharacterById(id: string): Character | undefined {
  return CHARACTERS.find((c) => c.id === id);
}
