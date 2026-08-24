export type MenuFilter = "All" | "Beer" | "Signature" | "Vodka + Ade" | "Non Alcoholic";

export type MenuSection = {
  id: string;
  number: string;
  filter: Exclude<MenuFilter, "All">;
  title: string;
  subtitle?: string;
  description?: string;
  items: string[];
  itemLabel?: string;
  layout: "classic" | "copper" | "recipe" | "photo" | "gold" | "minimal";
};

export const menuVisualFeature = {
  image: "/ayl/cocktail-color.jpg",
  imageAlt: "A vivid blue and green cocktail served on the Alcohol You Later wood bar",
  eyebrow: "Poured at the trailer",
  title: "Color, citrus, and a little nightlife.",
  caption: "A colorful AYL cocktail photographed at the bar. Ask Misty what’s pouring at your event.",
};

export const menuFilters: MenuFilter[] = ["All", "Beer", "Signature", "Vodka + Ade", "Non Alcoholic"];

export const menuSections: MenuSection[] = [
  { id: "beer", number: "01", filter: "Beer", title: "Beer", subtitle: "Cold classics", description: "Easy pours for a good time.", items: ["Bud Light", "Corona"], layout: "classic" },
  { id: "super-lyte", number: "02", filter: "Vodka + Ade", title: "Super Lyte Vodka + Ade", subtitle: "Four bright flavors", items: ["Orange", "Fruit Punch", "Lemon Lime", "Blue Chill"], layout: "copper" },
  { id: "ayl-tea", number: "03", filter: "Signature", title: "AYL Tea", subtitle: "Signature Drink Shot", items: ["1 oz Red Stag", "1 oz Peach Schnapps", "1 oz Fresh Sour Mix", "Splash of Sprite"], itemLabel: "What’s inside", layout: "recipe" },
  { id: "island-mix", number: "04", filter: "Signature", title: "AYL Island Mix", subtitle: "Featured drink", description: "A signature AYL favorite made for a colorful night.", items: [], layout: "photo" },
  { id: "berry-breeze", number: "05", filter: "Signature", title: "AYL Berry Breeze", subtitle: "Featured drink", description: "A bright featured pour from the current AYL menu.", items: [], layout: "gold" },
  { id: "pop", number: "06", filter: "Non Alcoholic", title: "Pop", subtitle: "Keep it flowing", items: ["Coca Cola", "Diet Coke", "Sprite"], layout: "minimal" },
];
