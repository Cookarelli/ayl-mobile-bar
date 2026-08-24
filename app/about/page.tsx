import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Wine } from "lucide-react";

export const metadata: Metadata = {
  title: "About AYL",
  description: "Meet Alcohol You Later, Chicago and Rockford’s premium mobile bar.",
};

export default function AboutPage() {
  return (
    <main className="interior-page about-page">
      <section className="page-hero about-hero"><div><Image className="about-brand-logo" src="/ayl/brand/ayl-logo-primary.png" alt="Alcohol You Later" width={132} height={132} /><p className="eyebrow">Alcohol You Later</p><h1>More than a<br /><em>mobile bar.</em></h1><p>A high-touch party experience built around good drinks, good people, and unforgettable nights.</p></div><img src="/ayl/trailer-exterior.jpg" alt="The black and copper Alcohol You Later trailer" /></section>
      <section className="story section-shell"><img src="/ayl/interior-shelf-bright.jpg" alt="Brightly lit flowers, citrus, and glassware inside the Alcohol You Later trailer" /><div><p className="eyebrow">Our vibe</p><h2>Details make<br /><em>the difference.</em></h2><p>AYL brings a polished, personal bar setup directly to the celebration. Think warm wood, copper glow, fresh garnishes, signature sips, and someone who genuinely wants your guests to have a great night.</p><p>Every booking can be shaped around your people and your occasion—because the best parties never feel one-size-fits-all.</p></div></section>
      <section className="values section-shell"><article><Wine size={28} /><h3>Made to celebrate</h3><p>From a milestone birthday to a wedding weekend, the bar belongs to the moment.</p></article><article><Sparkles size={28} /><h3>Styled with intention</h3><p>From the trailer to the garnish tray, every detail brings the AYL energy.</p></article></section>
      <section className="page-cta section-shell"><div><p className="eyebrow">Ready when you are</p><h2>Bring a little<br /><em>AYL energy.</em></h2></div><Link className="button" href="/book">Book the Bar <ArrowUpRight size={17} /></Link></section>
    </main>
  );
}
