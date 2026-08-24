import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { EventCard } from "@/components/EventCard";
import { upcomingEvents } from "@/data/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Preview how upcoming Alcohol You Later stops will appear around Chicago and Rockford.",
};

export default function EventsPage() {
  return (
    <main className="interior-page">
      <section className="page-hero events-hero"><div><p className="eyebrow">Upcoming AYL schedule</p><h1>Where we’re<br /><em>pouring.</em></h1><p>Public stops and private celebrations, all in one place.</p></div><img src="/ayl/cheers.jpg" alt="Alcohol You Later mobile bar glowing at night" /></section>
      <section className="section-shell event-list-section"><p className="eyebrow">Preview schedule</p><h2>Where We’re <em>Pouring</em></h2><p className="schedule-note">Dates and appearances shown here are sample content for this owner preview.</p><div className="event-card-grid">{upcomingEvents.map((event) => <EventCard event={event} key={event.id} />)}</div></section>
      <section className="book-prompt"><div className="section-shell"><p className="eyebrow">Your date could be next</p><h2>Book AYL For<br /><em>Your Event</em></h2><p>For birthdays, weddings, graduation parties, or simply an unforgettable night.</p><Link className="button" href="/book">Check Availability <ArrowUpRight size={17} /></Link></div></section>
    </main>
  );
}
