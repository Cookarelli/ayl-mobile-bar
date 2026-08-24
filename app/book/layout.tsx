import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book the Bar",
  description: "Bring Alcohol You Later’s mobile bar to your next celebration.",
};

export default function BookLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
