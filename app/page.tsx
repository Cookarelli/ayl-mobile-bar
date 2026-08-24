import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Crown,
  MapPin,
  Sparkles,
  Wine,
  type LucideIcon,
} from "lucide-react";

import { getDemoStatus, upcomingEvents } from "@/data/events";

export const metadata: Metadata = {
  title: "Chicago & Rockford’s Mobile Bar",
  description: "Alcohol You Later brings a polished mobile bar to Chicago and Rockford celebrations.",
};

const celebrations: Array<[string, string, LucideIcon]> = [
  ["Birthday nights", "A personal bar moment made to celebrate you.", Crown],
  ["Weddings", "Champagne energy with a custom pour plan.", Wine],
  ["Grad parties", "A high-vibe setup for the next big chapter.", Sparkles],
  ["Corporate & private", "Polished, simple service for your people.", CalendarDays],
];

export default function Home() {
  const status = getDemoStatus();
  const locationHeading = status.mode === "pouring" ? <>Tonight, we’re<br /><em>where the party is.</em></> : <>The next good<br />time is <em>already<br />on the calendar.</em></>;

  return (
    <main>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Chicago &amp; Rockford&apos;s Mobile Bar</p>
            <h1>We Bring the Bar.<br /><em>You Bring the Party.</em></h1>
            <p className="hero-description">Signature sips, polished setups, and the kind of celebration nobody wants to leave.</p>
            <div className="hero-actions">
              <Link className="button" href="/book">Book the Bar <ArrowUpRight size={17} /></Link>
              <Link className="text-link" href="/find-us">Find AYL <ArrowRight size={15} /></Link>
            </div>
            <div className={`status-card hero-status-card status-card--${status.tone}`}><span className="pulse" /><div><small>Live status · {status.eyebrow}</small><strong>{status.heading}</strong><p>{status.location} · {status.detail}</p></div></div>
          </div>
          <div className="hero-neon-art">
            <Image
              src="/ayl/brand/ayl-neon-hero.png"
              alt="Alcohol, You Later! Mobile Bar neon sign"
              width={1536}
              height={1024}
              priority
            />
          </div>
        </div>
      </section>

      <section className="intro section-shell">
        <div><p className="eyebrow">Not just a bar cart</p><h2>Good drinks. Good people.<br /><em>Unforgettable nights.</em></h2></div>
        <div className="intro-copy"><p>Alcohol You Later is the mobile bar that makes your celebration feel like the main event. From our black-and-copper trailer to every garnish on the counter, it is all in the details.</p><Link className="text-link" href="/about">Meet the bar <ArrowRight size={15} /></Link></div>
      </section>

      <section className="find-us">
        <div className="map-panel"><div className="map-grid" /><div className="map-ring ring-one" /><div className="map-ring ring-two" /><div className="map-pin"><MapPin size={25} fill="currentColor" /></div><p>{status.mapLabel}</p></div>
        <div className="location-copy"><p className="eyebrow">Live status · {status.eyebrow}</p><h2>{locationHeading}</h2><div className={`location-card location-card--${status.tone}`}><span className="live-dot" /><div><small>{status.mode === "pouring" ? "Tonight’s location" : "Up next"}</small><strong>{status.location}</strong><p>{status.countdown ?? status.detail}</p></div></div><div className="location-actions"><Link className="button button-outline" href={status.actionHref}>{status.actionLabel}</Link><Link className="text-link" href="/events">See Upcoming Stops <ArrowRight size={15} /></Link></div></div>
      </section>

      <section className="cheers-interlude">
        <img src="/ayl/trailer-exterior.jpg" alt="The Alcohol You Later mobile bar with its serving window open" />
        <div className="cheers-interlude-copy"><p className="eyebrow">The mobile bar</p><h2>The Bar Comes<br /><em>to You.</em></h2><p>AYL rolls in with a real black-and-copper bar, a warm wood serving window, fresh garnishes, and all the atmosphere your event needs.</p><Link className="text-link" href="/about">Step inside AYL <ArrowRight size={15} /></Link></div>
      </section>

      <section className="menu-preview section-shell">
        <div className="section-heading"><div><p className="eyebrow">The menu</p><h2>The good stuff,<br /><em>served with a vibe.</em></h2></div><img src="/ayl/interior-shelf-moody.jpg" alt="Moody copper-lit shelf inside the Alcohol You Later trailer" /></div>
        <div className="preview-sips"><article><h3>Beer</h3><p>Bud Light · Corona</p></article><article><h3>Super Lyte Vodka</h3><p>Fruit Punch · Orange · Lemon Lime · Blue Chill</p></article><article><h3>AYL Island Mix</h3><p>Signature featured drink</p></article><article><h3>AYL Berry Breeze</h3><p>Bright berry pour</p></article><article><h3>AYL Tea</h3><p>Signature drink shot</p></article><article><h3>Pop</h3><p>Coca Cola · Diet Coke · Sprite</p></article></div>
        <Link className="button button-outline menu-button" href="/menu">View Menu <ArrowUpRight size={17} /></Link>
      </section>

      <section className="events"><div className="section-shell"><p className="eyebrow">The occasion is yours</p><h2>Perfect for <em>any event.</em></h2><div className="event-grid">{celebrations.map(([title, copy, Icon]) => <article key={title}><Icon size={28} strokeWidth={1.5} /><h3>{title}</h3><p>{copy}</p><ArrowRight size={19} /></article>)}</div></div></section>

      <section className="stops-section section-shell"><div className="split-heading"><div><p className="eyebrow">Upcoming schedule</p><h2>Where we’re pouring<br /><em>next.</em></h2></div><Link className="text-link" href="/events">View all stops <ArrowRight size={15} /></Link></div><div className="home-stops">{upcomingEvents.slice(0, 3).map((event) => <article key={event.id}><strong>{new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(`${event.date}T12:00:00`))}</strong><div><p>{event.visibility === "private" ? "Private Event" : `${event.venue}, ${event.city}`}</p><h3>{event.name}</h3></div><ArrowRight size={18} /></article>)}</div></section>

      <section className="booking"><img src="/ayl/night-bar-cheers.jpg" alt="The Alcohol You Later bar and Cheers sign glowing at night" /><div className="booking-overlay" /><div className="booking-copy"><p className="eyebrow">Let’s make it a night</p><h2>Ready to<br /><em>Raise the Bar?</em></h2><p>Tell us about your event and we’ll bring the drinks, the details, and the unforgettable energy.</p><Link className="button" href="/book">Book Alcohol You Later <ArrowUpRight size={17} /></Link></div></section>
    </main>
  );
}
