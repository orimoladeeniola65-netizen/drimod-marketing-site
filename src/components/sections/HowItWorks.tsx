import Image from "next/image";
import type { ReactNode } from "react";
import { HOW } from "@/content/copy";
import { Reveal } from "@/components/ui/motion";
import { LockIcon, Phone, Stage } from "@/components/mockups/Phone";
import { EscrowScreen, PayIdScreen, SummaryCard } from "@/components/mockups/AppScreens";
import s from "./HowItWorks.module.css";

/* Four steps in alternating cards, each with a short description and visual. */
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
