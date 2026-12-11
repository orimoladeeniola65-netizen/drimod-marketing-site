"use client";

import { useEffect } from "react";

/*
 * The faint side line grids of How it works, For buyers, For vendors and FAQ
 * are drawn per section. This puts them on one page-wide 64px grid, with a
 * grid line exactly on each colour edge:
 *   - the grid is anchored to the top of For buyers (a line on that edge)
 *   - For buyers gets up to 63px of extra bottom padding so its height is a
 *     whole number of rows, which puts a line on the edge into For vendors
 * Each section reads its offset from --grid-y. Re-run on any resize.
 */
const SECTIONS = ["#how-it-works", "#for-buyers", "#for-vendors", "#faq"];
const ANCHOR = "#for-buyers";
const STEP = 64;

export default function GridAlign() {
  useEffect(() => {
    const els = SECTIONS.map((s) => document.querySelector<HTMLElement>(s)).filter(
      (e): e is HTMLElement => !!e,
    );
    const anchor = document.querySelector<HTMLElement>(ANCHOR);
    if (!anchor) return;

    let extra = 0;
    const update = () => {
      // round For buyers up to whole rows (measured without our own extra)
      const base = anchor.getBoundingClientRect().height - extra;
      const next = Math.round((STEP - (base % STEP)) % STEP);
      if (next !== extra) {
        extra = next;
        anchor.style.paddingBottom = extra ? `calc(var(--section-y) + ${extra}px)` : "";
      }
      const origin = anchor.getBoundingClientRect().top + window.scrollY;
      for (const el of els) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        const y = (((origin - top) % STEP) + STEP) % STEP;
        el.style.setProperty("--grid-y", `${y}px`);
      }
    };
    update();
    document.fonts?.ready.then(update);
    const ro = new ResizeObserver(() => requestAnimationFrame(update));
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);
  return null;
}
