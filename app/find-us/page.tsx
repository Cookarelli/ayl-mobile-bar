"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin, Navigation, Share2 } from "lucide-react";

import { EventCard } from "@/components/EventCard";
import { getDemoStatus, upcomingEvents } from "@/data/events";

export default function FindUsPage() {
  const [notice, setNotice] = useState("");
  const status = getDemoStatus();
  const heading = status.mode === "pouring" ? <>AYL is <em>pouring.</em></> : status.mode === "next-stop" ? <>Next stop,<br /><em>on the books.</em></> : <>Off the clock,<br /><em>still on call.</em></>;
  const intro = status.mode === "pouring" ? "The lights are on. Head over for a fresh pour." : status.mode === "next-stop" ? "Add the next stop to the plan and meet us under the lights." : "The next celebration is already on the calendar.";
  const statusLine = status.mode === "pouring" ? "Live now" : status.mode === "next-stop" ? "Next on the calendar" : "Back soon";

  function shareLocation() {
    setNotice(`Location shared: ${status.location}.`);
  }

  return (
    <main className="interior-page find-us-page">
      <section className="page-hero find-us-hero"><div><p className="eyebrow">Follow the glow</p><h1>Find the<br /><em>party.</em></h1><p>AYL travels for the celebration. Here’s where the bar is landing next.</p></div><img src="/ayl/cheers.jpg" alt="Guests celebrating with Alcohol You Later" /></section>
      <section className="section-shell current-pour-section">
        <div className="section-intro"><p className="eyebrow">Live status · {status.eyebrow}</p><h2>{heading}</h2><p>{intro}</p></div>
        <div className="location-demo-grid">
          <div className="dark-map" aria-label={`AYL location map: ${status.location}`}><div className="map-grid" /><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-pin live-map-pin"><MapPin size={26} fill="currentColor" /></div><div className="map-label">{status.mapLabel}</div><span className="map-watermark">MOBILE BAR MAP</span></div>
          <aside className={`pour-card pour-card--${status.tone}`}><span className="status-line"><span className="live-dot" /> {statusLine}</span><h3>{status.heading}</h3><div className="pour-detail"><small>{status.mode === "pouring" ? "Current location" : "Up next"}</small><strong>{status.location}</strong></div><div className="pour-detail"><small>{status.mode === "pouring" ? "Tonight" : "When"}</small><strong>{status.countdown ?? status.detail}</strong></div><div className="demo-actions">{status.actionHref === "/book" ? <Link className="button" href="/book">Book the Bar</Link> : <button className="button" type="button" onClick={() => setNotice(`Directions are ready for ${status.location}.`)}><Navigation size={16} /> {status.actionLabel}</button>}<button className="button button-outline" type="button" onClick={shareLocation}><Share2 size={16} /> Share Location</button></div>{notice ? <p className="interaction-note" role="status">{notice}</p> : null}</aside>
        </div>
      </section>
      <section className="section-shell upcoming-stops"><p className="eyebrow">Preview schedule</p><h2>Upcoming <em>Stops</em></h2><p className="schedule-note">Dates and appearances shown here are sample content for this owner preview.</p><div className="event-card-grid">{upcomingEvents.slice(0, 3).map((event) => <EventCard event={event} key={event.id} />)}</div></section>
    </main>
  );
}
