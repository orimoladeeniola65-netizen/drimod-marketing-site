import Image from "next/image";
import type { ReactNode } from "react";
import { InView } from "@/components/ui/motion";
import s from "./Phone.module.css";

/*
 * Shared iPhone frame and callouts for the product visuals. A phone can show
 * a rebuilt app screen or a supplied screenshot; active mockups use screens
 * rebuilt in AppScreens so they stay crisp and scale with the device.
 */

type PhoneProps = {
  /** a real screenshot, or */
  src?: string;
  /** intrinsic screenshot dimensions when they differ from the shared screens */
  imageWidth?: number;
  imageHeight?: number;
  /** a screen built in code (tidied from the real app) */
  children?: ReactNode;
  className?: string;
  /** move the screenshot up inside the screen, e.g. "-18%" */
  shift?: string;
  sizes?: string;
  priority?: boolean;
  /** "hero": the slim black frame of the hero demo (no titanium, no buttons) */
  look?: "hero" | "hand";
};

export function Phone({
  src,
  imageWidth = 780,
  imageHeight = 1381,
  children,
  className,
  shift,
  sizes = "(max-width: 900px) 70vw, 340px",
  priority,
  look,
}: PhoneProps) {
  return (
    <div className={`${s.phone} ${look === "hero" ? s.hero : ""} ${look === "hand" ? s.hand : ""} ${className ?? ""}`} aria-hidden="true">
      <span className={`${s.sideBtn} ${s.btnAction}`} />
      <span className={`${s.sideBtn} ${s.btnVolUp}`} />
      <span className={`${s.sideBtn} ${s.btnVolDown}`} />
      <span className={`${s.sideBtn} ${s.btnPower}`} />
      <div className={s.titanium}>
        <div className={s.bezel}>
          <div className={s.screen}>
            <div className={s.status}>
              <span className={s.time}>9:41</span>
              <span className={s.island} />
              <span className={s.signal}>
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className={s.battery} />
            </div>
            <div className={s.shot}>
              {children ?? (
                <Image
                  src={src ?? ""}
                  alt=""
                  width={imageWidth}
                  height={imageHeight}
                  sizes={sizes}
                  priority={priority}
                  style={shift ? { translate: `0 ${shift}` } : undefined}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Wraps a phone + its callouts. Callouts fade and rise in once, one after
 * another, when the stage scrolls into view; after that nothing moves.
 */
export function Stage({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <InView className={`${s.stage} ${className ?? ""}`} amount={0.25} role={label ? "img" : undefined} aria-label={label}>
      {children}
    </InView>
  );
}

type CalloutProps = {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  note?: string;
  className?: string;
  /** entrance delay in seconds */
  delay?: number;
  tone?: "ok" | "wait" | "dark";
};

export function Callout({ icon, label, value, note, className, delay = 0, tone = "ok" }: CalloutProps) {
  return (
    <div
      className={`${s.callout} ${tone === "dark" ? s.dark : ""} ${className ?? ""}`}
      style={{ ["--d" as string]: `${delay}s` }}
      aria-hidden="true"
    >
      <span className={`${s.icon} ${tone === "wait" ? s.iconWait : ""}`}>{icon}</span>
      <span className={s.text}>
        <small>{label}</small>
        <b>{value}</b>
        {note && <em>{note}</em>}
      </span>
    </div>
  );
}

/* small icons used only in callouts */
export function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <rect x="2.5" y="7" width="11" height="7.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
export function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 4.8V8l2.2 1.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
export function BankIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 6.2 8 2.8l6 3.4M3.5 7v5M6.5 7v5M9.5 7v5M12.5 7v5M2 13.6h12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
