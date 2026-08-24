import Link from "next/link";

export function SiteFooter() {
  return (
    <footer>
      <div className="footer-brand">
        <span className="brand-mark">AYL</span>
        <p>Alcohol You Later<br /><small>Mobile Dry Bar</small></p>
      </div>
      <p className="footer-note">We bring the bar. You bring the party.</p>
      <div className="footer-links">
        <Link href="/">Home</Link>
        <Link href="/menu">Menu</Link>
        <Link href="/find-us">Find Us</Link>
        <Link href="/events">Events</Link>
        <Link href="/about">About</Link>
        <Link href="/book">Book</Link>
      </div>
      <p className="copyright">© 2026 Alcohol You Later</p>
    </footer>
  );
}
