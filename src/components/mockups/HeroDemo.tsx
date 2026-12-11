"use client";

import { useEffect, useRef, useState } from "react";
import { HERO } from "@/content/copy";
import { usePrefersReducedMotion } from "@/components/ui/motion";
import { MakePaymentScreen } from "@/components/mockups/AppScreens";
import { HeroTransactionDetails } from "@/components/mockups/HeroScreens";
import s from "./HeroDemo.module.css";

/*
 * The hero phone: a short, looping demo of the same buyer home screen used in
 * For Buyers, followed by the transaction detail screen rebuilt from the
 * supplied screen reference (see HeroScreens.tsx):
 *   1. "Transactions": a Pay ID is typed into Make a payment, then Continue is tapped
 *   2. the screen pushes to that Pay ID's page (QR code, escrow timeline)
 * Runs only while on screen; with reduced motion it shows one still frame
 * (the Pay ID page).
 */
const ID = HERO.demo.payId;
const TYPE_START = 350; // ms after the field is focused
const TYPE_EVERY = 140; // ms per character

const STEPS = [
  1000, // 0 idle on "Make a payment"
  TYPE_START + ID.length * TYPE_EVERY + 450, // 1 field focused, Pay ID typed
  600, // 2 tap Continue
  4200, // 3 push to the Pay ID page, and stay there (no scrolling)
  700, // 4 fade out (the fade takes 0.5s)
  120, // 5 reset while still faded out (no transitions), then 0 fades back in
];
const STILL = 3; // the frame shown with reduced motion

export default function HeroDemo({ screenOnly = false }: { screenOnly?: boolean }) {
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);
  const [visible, setVisible] = useState(false);
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !reduce && visible;

  // advance through the steps
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      if (step === 4) setChars(0);
      setStep((n) => (n + 1) % STEPS.length);
    }, STEPS[step]);
    return () => clearTimeout(t);
  }, [step, running]);

  // type the Pay ID one character at a time
  useEffect(() => {
    if (!running || step !== 1) return;
    let iv: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      iv = setInterval(() => setChars((c) => Math.min(c + 1, ID.length)), TYPE_EVERY);
    }, TYPE_START);
    return () => {
      clearTimeout(start);
      clearInterval(iv);
    };
  }, [step, running]);

  const n = reduce ? STILL : step;
  const typed = reduce ? ID.length : chars;
  const inRange = (a: number, b: number) => n >= a && n <= b;
  const onB = inRange(3, 4);
  const cls = (...c: (string | false)[]) => c.filter(Boolean).join(" ");
  const views = (
    <div className={cls(s.views, (n === 4 || n === 5) && s.faded, n === 5 && s.instant)}>
      {/* screen 1: Make a payment */}
      <div className={cls(s.view, s.viewA, onB && s.away)}>
        <MakePaymentScreen
          value={inRange(1, 4) ? ID.slice(0, typed) : ""}
          caret={inRange(1, 2)}
          pressed={n === 2}
          tap={n === 2}
        />
      </div>

      {/* screen 2: the Pay ID page (QR code, escrow timeline) */}
      <div className={cls(s.view, s.viewB, onB && s.here)}>
        <HeroTransactionDetails payId={ID} amount={HERO.demo.amount} />
      </div>
    </div>
  );

  return (
    <div
      ref={ref}
      className={screenOnly ? s.inlineStage : s.stage}
      role="img"
      aria-label={`The Drimod app: a buyer enters Pay ID ${ID} and opens its transaction details, with a QR code, payment status and delivery timeline.`}
    >
      {screenOnly ? (
        views
      ) : (
        <div className={s.phone} aria-hidden="true">
          <div className={s.frame}>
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

              {views}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
