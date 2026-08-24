import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find Us",
  description: "See where Alcohol You Later is pouring in the Chicago and Rockford area.",
};

export default function FindUsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
