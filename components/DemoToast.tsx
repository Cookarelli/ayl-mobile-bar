"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MapPin, X } from "lucide-react";
import { useState } from "react";

import { getDemoStatus } from "@/data/events";

export function DemoToast() {
  const [visible, setVisible] = useState(true);
  const pathname = usePathname();
  const notification = getDemoStatus().notification;

  if (!visible || !notification || pathname !== "/") return null;

  return (
    <aside className="demo-toast" aria-live="polite">
      <Link href="/find-us" onClick={() => setVisible(false)}>
        <span className="toast-icon"><MapPin size={17} /></span>
        <span className="toast-copy">
          <small className="toast-kicker">Notification Preview</small>
          <strong>{notification.title}</strong>
          <small>{notification.body}</small>
          <em>{notification.cta} <ArrowRight size={14} /></em>
        </span>
      </Link>
      <button type="button" onClick={() => setVisible(false)} aria-label="Dismiss AYL location update"><X size={17} /></button>
    </aside>
  );
}
