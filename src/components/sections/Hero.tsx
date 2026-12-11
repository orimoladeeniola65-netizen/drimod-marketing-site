import Image from "next/image";
import { HERO, LINKS } from "@/content/copy";
import { T } from "@/lib/motion";
import { Reveal, WordReveal } from "@/components/ui/motion";
import { ArrowRight } from "@/components/ui/icons";
import HeroDemo from "@/components/mockups/HeroDemo";
import { Phone } from "@/components/mockups/Phone";
import s from "./Hero.module.css";

/* Hero: left-aligned copy with the same hand-held phone mockup as App Soon. */
export default function Hero() {
  return (
    <section className={s.hero} id="top" aria-labelledby="hero-title">
      <div className={s.photo} aria-hidden="true" />

      <div className={s.left}>
        <div className={s.copy}>
          <h1 className={s.h1} id="hero-title">
            <WordReveal text={HERO.title} delay={T.title} />
          </h1>
          <Reveal onLoad delay={T.lead} y={14}>
            <p className={s.lead}>{HERO.lead}</p>
          </Reveal>
          <Reveal onLoad delay={T.ctas} y={14} className={s.ctas}>
            <a href={LINKS.signup} className="btn btn--mint">
              {HERO.primary}
              <ArrowRight />
            </a>
            <a href="#how-it-works" className={`btn ${s.ghost}`}>
              {HERO.secondary}
              <ArrowRight width={16} height={16} />
            </a>
          </Reveal>

        </div>
      </div>

      <div className={s.right}>
        <div className={s.handStage} role="img" aria-label="A hand holding a phone with an animated Drimod app demo">
          <Image
            src="/app/hand-dark.png"
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 145vw, 60vw"
            className={s.hand}
          />
          <Phone className={s.device}>
            <HeroDemo screenOnly />
          </Phone>
        </div>
      </div>
    </section>
  );
}
