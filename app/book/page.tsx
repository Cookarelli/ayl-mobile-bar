"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { FormEvent, useState } from "react";

type BookingDraft = {
  occasion: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  guests: string;
  setting: string;
  details: string;
  requests: string;
  name: string;
  email: string;
  phone: string;
};

const occasions = ["Birthday", "Wedding", "Graduation", "Corporate Event", "Private Party", "Other"];
const emptyBooking: BookingDraft = { occasion: "", date: "", startTime: "", endTime: "", location: "", guests: "", setting: "", details: "", requests: "", name: "", email: "", phone: "" };

function saveDemoBooking(booking: BookingDraft) {
  const existing = JSON.parse(window.localStorage.getItem("ayl-demo-bookings") ?? "[]") as BookingDraft[];
  window.localStorage.setItem("ayl-demo-bookings", JSON.stringify([...existing, { ...booking }]));
}

export default function BookPage() {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<BookingDraft>(emptyBooking);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const update = (key: keyof BookingDraft, value: string) => setDraft((current) => ({ ...current, [key]: value }));
  const requiredFields = [["occasion"], ["date", "startTime", "endTime", "location"], ["guests", "setting"], ["name", "email", "phone"]] as Array<Array<keyof BookingDraft>>;

  function next() {
    if (requiredFields[step - 1].some((field) => !draft[field].trim())) { setError("A few party details are still needed before we continue."); return; }
    setError("");
    setStep((current) => current + 1);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (requiredFields[3].some((field) => !draft[field].trim())) { setError("Please add your contact details so Misty can follow up."); return; }
    saveDemoBooking(draft);
    setComplete(true);
  }

  if (complete) return <main className="interior-page confirmation-page"><section className="confirmation"><Image className="confirmation-logo" src="/ayl/brand/ayl-logo-primary.png" alt="Alcohol You Later" width={144} height={144} /><p className="eyebrow">Booking request saved</p><h1>Your party is officially<br /><em>on our radar.</em></h1><p>Misty will review the details and follow up about availability.</p><div className="confirmation-actions"><Link className="button" href="/">Back Home</Link><Link className="button button-outline" href="/events">View Upcoming Events</Link></div><small>Your details are saved on this device and have not been sent.</small></section></main>;

  return (
    <main className="interior-page booking-page">
      <section className="booking-intro"><div className="section-shell"><p className="eyebrow">Reserve the vibe</p><h1>Bring AYL to<br /><em>Your Party.</em></h1><p>Tell us the essentials and Misty will follow up about availability.</p></div></section>
      <section className="section-shell booking-shell"><div className="booking-progress" aria-label={`Step ${step} of 4`}>{[1, 2, 3, 4].map((number) => <span className={number <= step ? "is-active" : ""} key={number}><b>{number}</b><i /></span>)}</div><div className="booking-step-label">Step {step} of 4</div>
        <form className="booking-form" onSubmit={submit} noValidate>
          {step === 1 ? <fieldset><legend>What are we celebrating?</legend><p>Pick the party that needs a little AYL energy.</p><div className="choice-grid">{occasions.map((occasion) => <button className={draft.occasion === occasion ? "choice-card selected" : "choice-card"} type="button" onClick={() => update("occasion", occasion)} key={occasion}>{occasion}</button>)}</div></fieldset> : null}
          {step === 2 ? <fieldset><legend>When and where?</legend><p>We’ll use this to check availability and travel details.</p><div className="form-grid"><label>Event date<input type="date" value={draft.date} onChange={(event) => update("date", event.target.value)} onBlur={(event) => update("date", event.target.value)} required /></label><label>Start time<input type="time" value={draft.startTime} onChange={(event) => update("startTime", event.target.value)} onBlur={(event) => update("startTime", event.target.value)} required /></label><label>End time<input type="time" value={draft.endTime} onChange={(event) => update("endTime", event.target.value)} onBlur={(event) => update("endTime", event.target.value)} required /></label><label className="full-width">Event city / location<input type="text" placeholder="Rockford, IL" value={draft.location} onChange={(event) => update("location", event.target.value)} required /></label></div></fieldset> : null}
          {step === 3 ? <fieldset><legend>Tell us about the party.</legend><p>The good details help create a better bar setup.</p><div className="form-grid"><label>Estimated guest count<input type="number" min="1" placeholder="50" value={draft.guests} onChange={(event) => update("guests", event.target.value)} required /></label><div className="field-group"><span>Indoor or outdoor</span><div className="segmented-control"><button className={draft.setting === "Indoor" ? "selected" : ""} type="button" onClick={() => update("setting", "Indoor")}>Indoor</button><button className={draft.setting === "Outdoor" ? "selected" : ""} type="button" onClick={() => update("setting", "Outdoor")}>Outdoor</button></div></div><label className="full-width">Occasion details<textarea rows={4} placeholder="Tell us about the celebration..." value={draft.details} onChange={(event) => update("details", event.target.value)} /></label><label className="full-width">Special requests<textarea rows={3} placeholder="Signature colors, drink ideas, access notes..." value={draft.requests} onChange={(event) => update("requests", event.target.value)} /></label></div></fieldset> : null}
          {step === 4 ? <fieldset><legend>How should Misty reach you?</legend><p>We’ll keep this simple, personal, and party-focused.</p><div className="form-grid"><label>Name<input type="text" autoComplete="name" value={draft.name} onChange={(event) => update("name", event.target.value)} required /></label><label>Email<input type="email" autoComplete="email" value={draft.email} onChange={(event) => update("email", event.target.value)} required /></label><label className="full-width">Phone<input type="tel" autoComplete="tel" value={draft.phone} onChange={(event) => update("phone", event.target.value)} required /></label></div></fieldset> : null}
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          <div className="form-actions">{step > 1 ? <button className="back-button" type="button" onClick={() => { setError(""); setStep((current) => current - 1); }}><ArrowLeft size={16} /> Back</button> : <span />}{step < 4 ? <button className="button" type="button" onClick={next}>Continue <ArrowRight size={17} /></button> : <button className="button" type="submit">Save My Request <Sparkles size={17} /></button>}</div>
        </form>
      </section>
    </main>
  );
}
