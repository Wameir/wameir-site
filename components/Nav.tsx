"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WeirMark } from "./WeirLattice";

// Founder pages first, together; the community cluster last, labelled for its
// audience. "For communities" is the cluster's one name on every surface.
const LINKS = [
  { href: "/", label: "Home" },
  { href: "/owners", label: "For owners" },
  { href: "/approach", label: "Approach" },
  { href: "/team", label: "Team" },
  { href: "/faq", label: "FAQ" },
  { href: "/working-toward", label: "For communities" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change. Adjusted during render rather than
  // in an effect, so the closed menu paints with the new page.
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  return (
    <nav className={`nav${scrolled ? " nav--scrolled" : ""}`} data-open={open}>
      <div className="nav__inner">
        <Link className="nav__brand" href="/" aria-label="Wameir — home">
          <WeirMark size={38} />
          <b>WAMEIR</b>
        </Link>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="nav__menu" id="nav-menu">
          <ul className="nav__links">
            {LINKS.map((l) => {
              const active =
                l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="nav__link"
                    aria-current={active ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          {/* One button: the founder action. The community path is the nav item
              beside it; a second button with a near-identical label went to a
              different page. */}
          <div className="nav__cta">
            <Link className="btn btn--gold" href="/owners" data-cta="sell" data-cta-location="nav">
              Sell your company
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
