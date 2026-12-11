import { HERO, PROTECTION } from "@/content/copy";
import { InView, Reveal } from "@/components/ui/motion";
import { Check } from "@/components/ui/icons";
import { Phone } from "@/components/mockups/Phone";
import { PayIdPageScreen } from "@/components/mockups/AppScreens";
import s from "./Protection.module.css";

/*
 * Built-in protection: a deep brand band with copy on the left and the buyer
 * Pay ID screen rising from the section's bottom edge on the right.
 * All strings come from PROTECTION in copy.ts.
 */
export default function Protection() {
  return (
    <section className={s.section} id="protection" aria-labelledby="protection-title">
      <span className={s.naira} aria-hidden="true">₦</span>
      <div className={`container ${s.grid}`}>
        <Reveal className={s.copy}>
          <span className={s.pill}>{PROTECTION.kicker}</span>
          <h2 className={s.title} id="protection-title">
            {PROTECTION.title}
          </h2>
          <p className={s.sub}>{PROTECTION.sub}</p>
          <ul className={s.chips}>
            {PROTECTION.chips.map((chip) => (
              <li key={chip}>
                <span className={s.chipTick}>
                  <Check width={10} height={10} />
                </span>
                {chip}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* the phone rises from the section edge, like the supplied reference */}
        <Reveal className={s.visual} delay={0.12} y={32}>
          <InView
            className={s.scene}
            role="img"
            aria-label="The Drimod buyer Pay ID screen rising from the bottom of the built-in protection section, showing escrow protection and OTP delivery confirmation"
          >
            <div className={s.fade}>
              <Phone look="hero" className={s.phone}>
                <PayIdPageScreen payId={HERO.demo.payId} />
              </Phone>
            </div>
          </InView>
        </Reveal>
      </div>
    </section>
  );
}
