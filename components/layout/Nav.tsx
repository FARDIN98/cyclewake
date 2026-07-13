"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MoonMark, GooglePlayBadge } from "../ui/Marks";

const LINKS = [
  { id: "why", label: "Why cycles" },
  { id: "features", label: "Features" },
  { id: "how", label: "How it works" },
  { id: "privacy", label: "Privacy" },
  { id: "faq", label: "FAQ" },
];

/**
 * Fixed top nav. Gains a frosted background once scrolled, and — on the home
 * page only — highlights the section currently in view via IntersectionObserver.
 * Anchor targets become `/#id` off the home page so they still work from /privacy.
 */
export function Nav() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled((window.scrollY || window.pageYOffset) > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(onScroll); // initial sync, deferred out of the effect body
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!home) return;
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive((e.target as HTMLElement).id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, [home]);

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <nav className={scrolled ? "scrolled" : undefined}>
      <div className="nav-in">
        <a className="brand" href={home ? "#top" : "/"}>
          <MoonMark />
          Cyclewake
        </a>
        <div className="nav-links">
          {LINKS.map((l) => (
            <a key={l.id} href={href(l.id)} className={active === l.id ? "active" : undefined}>
              {l.label}
            </a>
          ))}
        </div>
        <div className="nav-cta">
          <span className="soon">Coming soon</span>
          <GooglePlayBadge />
        </div>
      </div>
    </nav>
  );
}
