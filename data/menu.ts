export type MenuFilter = "All" | "Beer" | "Signature" | "Vodka + Ade" | "Non Alcoholic";

export type MenuSection = {
  id: string;
  filter: Exclude<MenuFilter, "All">;
  title: string;
  subtitle?: string;
  description?: string;
  items: string[];
  itemLabel?: string;
  image?: { src: string; alt: string };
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
  { id: "beer", filter: "Beer", title: "Beer", subtitle: "Cold classics", description: "Easy pours for a good time.", items: ["Bud Light", "Corona"], layout: "classic" },
  { id: "super-lyte", filter: "Vodka + Ade", title: "Super Lyte Vodka", subtitle: "Vodka + Ade · Four bright flavors", items: ["Fruit Punch", "Orange", "Lemon Lime", "Blue Chill"], layout: "copper" },
  { id: "island-mix", filter: "Signature", title: "AYL Island Mix", subtitle: "Featured drink", description: "A signature AYL favorite made for a colorful night.", items: [], image: { src: "/ayl/cocktail-color.jpg", alt: "A colorful AYL Island Mix served at the mobile bar" }, layout: "photo" },
  { id: "berry-breeze", filter: "Signature", title: "AYL Berry Breeze", subtitle: "Featured drink", description: "A bright berry pour from the current AYL menu.", items: [], layout: "gold" },
  { id: "ayl-tea", filter: "Signature", title: "AYL Tea", subtitle: "Signature Drink Shot", items: ["1 oz Red Stag", "1 oz Peach Schnapps", "1 oz Fresh Sour Mix", "Splash of Sprite"], itemLabel: "What’s inside", layout: "recipe" },
  { id: "pop", filter: "Non Alcoholic", title: "Pop", subtitle: "Keep it flowing", items: ["Coca Cola", "Diet Coke", "Sprite"], layout: "minimal" },
];
