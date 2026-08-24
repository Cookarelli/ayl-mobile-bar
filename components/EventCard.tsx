"use client";

import { CalendarPlus, LockKeyhole, MapPin } from "lucide-react";

import { AylEvent } from "@/data/events";

function dateLabel(value: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", weekday: "short" })
    .format(new Date(`${value}T12:00:00`));
}

function calendarTime(value: string) {
  const match = value.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/);
  if (!match) return "000000";
  let hour = Number(match[1]);
  if (match[3] === "PM" && hour !== 12) hour += 12;
  if (match[3] === "AM" && hour === 12) hour = 0;
  return `${hour.toString().padStart(2, "0")}${match[2]}00`;
}

export function EventCard({ event }: { event: AylEvent }) {
  const addToCalendar = () => {
    const eventDate = event.date.replaceAll("-", "");
    const content = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `UID:${event.id}@preview.alcoholyoulater`,
      `DTSTART:${eventDate}T${calendarTime(event.startTime)}`,
      `DTEND:${eventDate}T${calendarTime(event.endTime)}`,
      `SUMMARY:${event.name}`,
      "DESCRIPTION:Sample Alcohol You Later preview schedule entry.",
      `LOCATION:${event.visibility === "private" ? "Private Event" : `${event.venue}, ${event.city}`}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/calendar" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${event.id}.ics`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  const [weekday, month, day] = dateLabel(event.date).split(" ");

  return (
    <article className={`event-card ${event.visibility}`}>
      <div className="event-date"><span>{weekday}</span><strong>{month} {day}</strong></div>
      <div className="event-card-copy">
        <div className="event-meta">
          <span>{event.visibility === "private" ? <><LockKeyhole size={13} /> Private Event</> : <><MapPin size={13} /> {event.venue}, {event.city}</>}</span>
          <span>{event.startTime} – {event.endTime}</span>
        </div>
        <h3>{event.name}</h3>
        <p>{event.description}</p>
      </div>
      <button type="button" className="calendar-button" onClick={addToCalendar}>
        <CalendarPlus size={16} /><span>Add to calendar</span>
      </button>
    </article>
  );
}
