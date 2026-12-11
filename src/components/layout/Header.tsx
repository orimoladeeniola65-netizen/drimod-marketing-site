"use client";

import { useEffect, useState } from "react";
import { HEADER_CTA, NAV } from "@/content/copy";
import { Close, Menu } from "@/components/ui/icons";
import Wordmark from "@/components/layout/Wordmark";
import s from "./Header.module.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Shadow once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    // "top" (hero) is observed too so scrolling back up clears the highlight
    const ids = ["top", ...NAV.map((n) => n.href.slice(1))];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "top" ? "" : `#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll + close on Escape / resize to desktop
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={`${s.header} ${scrolled || open ? s.scrolled : ""}`}>
      <div className={`container ${s.bar}`}>
        <a href="#top" className={s.logo} onClick={() => setOpen(false)}>
          <Wordmark size="compact" />
        </a>

        <nav className={s.nav} aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`${s.link} ${active === n.href ? s.active : ""}`}
              aria-current={active === n.href ? "true" : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className={s.actions}>
          <button type="button" className={s.login} aria-disabled="true">
            {HEADER_CTA.login}
          </button>
          <button type="button" className="btn btn--dark btn--sm" aria-disabled="true">
            {HEADER_CTA.signup}
          </button>
        </div>

        <button
          type="button"
          className={s.toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <div id="mobile-menu" className={`${s.sheet} ${open ? s.sheetOpen : ""}`} hidden={!open}>
        <nav className="container" aria-label="Mobile">
          <ul className={s.sheetList}>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={s.sheetLink} onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className={s.sheetCtas}>
            <button type="button" className="btn btn--outline" aria-disabled="true">
              {HEADER_CTA.login}
            </button>
            <button type="button" className="btn btn--dark" aria-disabled="true">
              {HEADER_CTA.signup}
            </button>
          </div>
        </nav>
      </div>
      {open && <div className={s.scrim} onClick={() => setOpen(false)} aria-hidden="true" />}
    </header>
  );
}
