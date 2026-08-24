"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["Menu", "/menu"],
  ["Find Us", "/find-us"],
  ["Events", "/events"],
  ["About", "/about"],
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Alcohol You Later home">
        <Image
          className="brand-logo"
          src="/ayl/brand/ayl-logo-primary.png"
          alt=""
          width={58}
          height={58}
          priority
        />
        <span className="brand-copy">
          <span>Alcohol You Later</span>
          <small>Mobile Bar</small>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, href]) => (
          <Link className={pathname === href ? "active" : ""} href={href} key={href}>{label}</Link>
        ))}
      </nav>
      <Link className="button header-cta" href="/book">Book AYL <ArrowUpRight size={16} /></Link>
      <button
        className="mobile-menu-button"
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
      >
        {open ? <X size={22} /> : <Menu size={23} />}
      </button>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav-panel open" aria-label="Mobile menu">
          {links.map(([label, href]) => (
            <Link onClick={() => setOpen(false)} className={pathname === href ? "active" : ""} href={href} key={href}>{label}</Link>
          ))}
          <Link onClick={() => setOpen(false)} href="/book">Book AYL <ArrowUpRight size={14} /></Link>
        </nav>
      )}
    </header>
  );
}
