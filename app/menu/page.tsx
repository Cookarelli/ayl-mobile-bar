import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { MenuExperience } from "@/components/MenuExperience";

export const metadata: Metadata = {
  title: "Menu",
  description: "Explore the current Alcohol You Later mobile dry bar menu.",
};

export default function MenuPage() {
  return (
    <main className="interior-page menu-page">
      <section className="page-hero menu-hero">
        <div>
          <p className="eyebrow">The AYL pour list</p>
          <h1>Good drinks,<br /><em>no filler.</em></h1>
          <p>Everything on the current AYL menu, ready for the next celebration.</p>
        </div>
        <img src="/ayl/bar-bottles.jpg" alt="Bottles and bar equipment inside the Alcohol You Later trailer" />
      </section>
      <section className="section-shell menu-content"><MenuExperience /></section>
      <section className="page-cta section-shell"><div><p className="eyebrow">Want this at your party?</p><h2>Let’s make the<br /><em>guest list jealous.</em></h2></div><Link className="button" href="/book">Book AYL <ArrowUpRight size={17} /></Link></section>
    </main>
  );
}
