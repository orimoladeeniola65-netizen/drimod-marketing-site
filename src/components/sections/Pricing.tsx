"use client";

import { useState } from "react";
import { PRICING } from "@/content/copy";
import { Reveal } from "@/components/ui/motion";
import s from "./Pricing.module.css";

/* Fee logic: identical to drimod.tech (3%, capped at ₦5,000, max ₦5,000,000) */
const PRESETS = [45000, 100000, 300000, 1000000];
const MAX = 5_000_000;
const RATE = 0.03;
const CAP = 5000;

const naira = (n: number) =>
  "₦" + n.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Pricing() {
  const [value, setValue] = useState("100000");

  const raw = Number(value) || 0;
  const amount = Math.min(raw, MAX);
  const rawFee = RATE * amount;
  const fee = Math.min(rawFee, CAP);
  const payout = Math.max(amount - fee, 0);
  const capApplied = rawFee > CAP;
  const feePct = amount ? (fee / amount) * 100 : 0;
  const effective = amount ? `${parseFloat(((fee / amount) * 100).toFixed(2))}%` : "0%";
  const error = raw > MAX ? PRICING.maxError : "";

  return (
    <section className={`section ${s.section}`} id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <Reveal as="header" className={s.head}>
          <span className={s.pill}>{PRICING.kicker}</span>
          <h2 className="h2" id="pricing-title">
            {PRICING.title}
          </h2>
          <p className="sub">{PRICING.sub}</p>
        </Reveal>

        <Reveal className={s.calc} delay={0.1}>
          {/* Input panel */}
          <div className={s.input}>
            <label htmlFor="calc-amount" className={s.label}>
              {PRICING.label}
            </label>
            <div className={`${s.field} ${error ? s.fieldError : ""}`}>
              <span className={s.currency} aria-hidden="true">
                ₦
              </span>
              <input
                id="calc-amount"
                inputMode="numeric"
                autoComplete="off"
                placeholder={PRICING.placeholder}
                value={value ? Number(value).toLocaleString("en-NG") : ""}
                onChange={(e) => setValue(e.target.value.replace(/\D/g, "").slice(0, 8))}
                aria-describedby="calc-error"
              />
            </div>
            <div id="calc-error" className={s.error} role="status">
              {error}
            </div>

            <input
              type="range"
              className={s.range}
              aria-label={PRICING.sliderLabel}
              min={0}
              max={MAX}
              step={5000}
              value={amount}
              onChange={(e) => setValue(String(e.target.value))}
              style={{ ["--fill" as string]: `${(amount / MAX) * 100}%` }}
            />
            <div className={s.rangeLabels}>
              <span>{PRICING.rangeMin}</span>
              <span>{PRICING.rangeMax}</span>
            </div>

            <div className={s.presets}>
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={amount === p ? s.presetOn : ""}
                  aria-pressed={amount === p}
                  onClick={() => setValue(String(p))}
                >
                  {"₦" + p.toLocaleString("en-NG")}
                </button>
              ))}
            </div>
          </div>

          {/* Result panel */}
          <div className={s.result} aria-live="polite">
            <div className={s.resultHead}>
              <span>{PRICING.receive}</span>
              {capApplied && <em className={s.capBadge}>{PRICING.capBadge}</em>}
            </div>
            <div className={s.big}>{naira(payout)}</div>

            <div className={s.bar} role="img" aria-label={`Commission is ${effective} of the sale`}>
              <i style={{ width: `${100 - feePct}%` }} />
              <i style={{ width: `${feePct}%` }} />
            </div>

            <dl className={s.rows}>
              <div>
                <dt>{PRICING.rows.amount}</dt>
                <dd>{naira(amount)}</dd>
              </div>
              <div className={s.feeRow}>
                <dt>{PRICING.rows.fee}</dt>
                <dd>-{naira(fee)}</dd>
              </div>
              <div>
                <dt>{PRICING.rows.rate}</dt>
                <dd>{effective}</dd>
              </div>
            </dl>

            <aside className={s.infoBox} aria-label="Pricing information">
              <span className={s.infoIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 11v5M12 8h.01" />
                </svg>
              </span>
              <div className={s.infoContent}>
                <strong className={s.infoTitle}>Fee details</strong>
                <p className={s.infoRate}>3% per sale · max ₦5,000</p>
                <p className={s.fine}>{PRICING.fine}</p>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
