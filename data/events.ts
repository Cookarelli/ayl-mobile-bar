export type AylEvent = { id: string; date: string; name: string; city: string; venue?: string; startTime: string; endTime: string; visibility: "public" | "private"; description: string; };

export const currentPour = { location: "Rockford Area", hours: "6:00 PM to 10:00 PM", status: "AYL is pouring" };

export const upcomingEvents: AylEvent[] = [
  { id: "riverfront-night-market", date: "2026-09-05", name: "Riverfront Night Market", city: "Rockford, IL", venue: "Davis Park", startTime: "6:00 PM", endTime: "10:00 PM", visibility: "public", description: "An easygoing evening of local makers, music, and AYL favorites." },
  { id: "golden-birthday", date: "2026-09-12", name: "Golden Birthday Celebration", city: "Rockford Area", startTime: "7:00 PM", endTime: "11:00 PM", visibility: "private", description: "A private birthday pour with a custom black-and-gold setup." },
  { id: "fall-festival", date: "2026-09-19", name: "Autumn on the Avenue", city: "Loves Park, IL", venue: "Riverside Boulevard", startTime: "4:00 PM", endTime: "9:00 PM", visibility: "public", description: "Find us for a bright pour while the neighborhood celebrates fall." },
  { id: "company-toast", date: "2026-09-26", name: "Company Anniversary Toast", city: "Rockford Area", startTime: "6:30 PM", endTime: "10:30 PM", visibility: "private", description: "A private, polished celebration for a hardworking team." },
];

export type AylDemoMode = "pouring" | "next-stop" | "off-clock";

// Owner preview setting — switch this one value to show each AYL state.
export const AYL_DEMO_MODE: AylDemoMode = "pouring";

export type AylDemoStatus = {
  mode: AylDemoMode;
  tone: "live" | "next" | "resting";
  eyebrow: string;
  heading: string;
  location: string;
  detail: string;
  countdown?: string;
  actionLabel: string;
  actionHref: "/find-us" | "/book";
  mapLabel: string;
  notification?: { title: string; body: string; cta: string };
};

export const nextPublicEvent = upcomingEvents.find((event) => event.visibility === "public")!;

export function getDemoStatus(): AylDemoStatus {
  if (AYL_DEMO_MODE === "next-stop") {
    return {
      mode: "next-stop",
      tone: "next",
      eyebrow: "Next stop",
      heading: `AYL is headed to ${nextPublicEvent.name}`,
      location: `${nextPublicEvent.venue} · ${nextPublicEvent.city}`,
      detail: "Saturday, September 5 · 6:00 PM",
      countdown: "The next pour is on the calendar.",
      actionLabel: "View Next Stop",
      actionHref: "/find-us",
      mapLabel: "DAVIS PARK · ROCKFORD",
    };
  }

  if (AYL_DEMO_MODE === "off-clock") {
    return {
      mode: "off-clock",
      tone: "resting",
      eyebrow: "Off the clock",
      heading: "The bar is resting up",
      location: `Next: ${nextPublicEvent.name}`,
      detail: "Saturday, September 5 · 6:00 PM",
      actionLabel: "Book the Bar",
      actionHref: "/book",
      mapLabel: "NEXT EVENT · RIVERFRONT NIGHT MARKET",
    };
  }

  return {
    mode: "pouring",
    tone: "live",
    eyebrow: "Pouring now",
    heading: currentPour.status,
    location: currentPour.location,
    detail: currentPour.hours,
    actionLabel: "Get Directions",
    actionHref: "/find-us",
    mapLabel: "ROCKFORD AREA",
    notification: {
      title: "THE ALCOHOLYLATOR HAS LANDED",
      body: "A future alert could say: We’re pouring nearby tonight.",
      cta: "View Location",
    },
  };
}
