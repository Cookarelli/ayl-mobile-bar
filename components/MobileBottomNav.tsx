"use client";
import Link from "next/link";
import { CalendarDays, Home, MapPin, NotebookTabs, PartyPopper } from "lucide-react";
import { usePathname } from "next/navigation";
const links = [["Home", "/", Home], ["Menu", "/menu", NotebookTabs], ["Find Us", "/find-us", MapPin], ["Book", "/book", PartyPopper], ["Events", "/events", CalendarDays]] as const;
export function MobileBottomNav() { const pathname = usePathname(); return <nav className="bottom-nav" aria-label="Mobile navigation">{links.map(([label, href, Icon]) => <Link key={href} href={href} className={`${pathname === href ? "active" : ""} ${label === "Book" ? "book-nav" : ""}`}><Icon size={18} /><span>{label}</span></Link>)}</nav>; }
