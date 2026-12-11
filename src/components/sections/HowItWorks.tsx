import Image from "next/image";
import type { ReactNode } from "react";
import { HOW } from "@/content/copy";
import { Reveal } from "@/components/ui/motion";
import { LockIcon, Phone, Stage } from "@/components/mockups/Phone";
import { EscrowScreen, PayIdScreen, SummaryCard } from "@/components/mockups/AppScreens";
import s from "./HowItWorks.module.css";

/*
 * How it works, as a bento: wide + narrow, then narrow + wide; dark and
 * light cards alternate diagonally. Every card has one structure (the
 * hierarchy after grey.co): the step pill, a bold title and one line of
 * text at the top; the visual below. Only the photo (step 3) gets a small tag
 * (label + value): on the app screens it would repeat what they show.
 * Sizes and spacing sit on a 4px grid (see the CSS). No gradients.
 *   1 (wide, boutique photo under a flat petrol tint, Burgess Milner,
 *     Unsplash License)  the vendor's Pay ID screen (AppScreens: QR, Share)
 *   2 (narrow, amber-sand) the buyer's escrow timeline (AppScreens)
 *   3 (narrow, light mint)  at her door the buyer shows her code to the rider (AI-generated image, Gamma) + the OTP
 *   4 (wide, mint accent)   the transaction summary (AppScreens), same ₦1,000,000
 *                          Pay ID (3% capped at ₦5,000 -> ₦995,000)
 * The app screens are rebuilt in code and kept in the mockups folder.
 */
type Step = (typeof HOW.steps)[number];

export default function HowItWorks() {
  const [s1, s2, s3, s4] = HOW.steps;
  return (
    <section className={`section ${s.section}`} id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <Reveal as="header" className={s.head}>
          <span className={s.pill}>{HOW.kicker}</span>
          <h2 className="h2" id="how-title">
            {HOW.title}
          </h2>
          <p className="sub">{HOW.sub}</p>
        </Reveal>

        <ol className={s.bento}>
          {/* 1. vendor creates a Pay ID */}
          <Reveal as="li" className={`${s.tile} ${s.wide} ${s.photoTile}`} y={28}>
            <Image src="/hero/shopper-bg.jpg" alt="" fill sizes="(max-width: 899px) 92vw, 720px" className={s.bg} />
            <Text n={1} step={s1} />
            <Stage className={s.visual}>
              <Phone look="hero" className={s.phone}>
                <PayIdScreen />
              </Phone>
            </Stage>
          </Reveal>

          {/* 2. buyer pays into escrow */}
          <Reveal as="li" className={`${s.tile} ${s.narrow} ${s.sand}`} delay={0.06} y={28}>
            <Text n={2} step={s2} />
            <Stage className={s.visual}>
              <Phone look="hero" className={s.phone}>
                <EscrowScreen />
              </Phone>
            </Stage>
          </Reveal>

          {/* 3. deliver and confirm */}
          <Reveal as="li" className={`${s.tile} ${s.narrow} ${s.softMint}`} y={28}>
            <Text n={3} step={s3} />
            <Stage className={`${s.visual} ${s.photoFrame}`}>
              <Image
                src="/how/buyer-shares-otp.jpg"
                alt="At her door, a buyer shows the delivery code on her phone while the rider checks it on his"
                fill
                sizes="(max-width: 899px) 92vw, 480px"
                className={s.photo}
              />
              <Tag icon={<LockIcon />} label="Delivery OTP" value="482916" wait />
            </Stage>
          </Reveal>

          {/* 4. vendor gets paid */}
          <Reveal as="li" className={`${s.tile} ${s.wide} ${s.mintAccent}`} delay={0.06} y={28}>
            <Text n={4} step={s4} />
            <Stage className={`${s.visual} ${s.summaryFrame}`} label="Transaction summary: ₦1,000,000, minus ₦5,000 commission, the vendor receives ₦995,000.">
              <div className={s.deck}>
                <SummaryCard />
              </div>
            </Stage>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}

/* the step's text at the top of the card: pill, title, one line */
function Text({ n, step }: { n: number; step: Step }) {
  return (
    <div className={s.text}>
      <span className={s.num}>Step {n}</span>
      <h3 className={s.title}>{step.title}</h3>
      <p className={s.body}>{step.body}</p>
    </div>
  );
}

/* a small tag on the visual: icon, label, value */
function Tag({ icon, label, value, wait }: { icon: ReactNode; label: string; value: string; wait?: boolean }) {
  return (
    <div className={s.tag} aria-hidden="true">
      <span className={`${s.tagIcon} ${wait ? s.tagWait : ""}`}>{icon}</span>
      <span className={s.tagText}>
        <small>{label}</small>
        <b>{value}</b>
      </span>
    </div>
  );
}
