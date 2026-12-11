import { BUYERS, LINKS } from "@/content/copy";
import { Reveal } from "@/components/ui/motion";
import { ArrowRight, Check, Lock, ShieldCheck } from "@/components/ui/icons";
import { Phone, Stage } from "@/components/mockups/Phone";
import { BuyerHomeScreen } from "@/components/mockups/AppScreens";
import s from "./Buyers.module.css";

/*
 * For buyers, after grey.co's "A truly global foreign account": one petrol
 * panel on the soft mint page.
 *   top:    the title, one line and the button on the left; on the right the
 *           top half of the phone (header, search, status filters and one
 *           delivered order: the app's screen tidied, see AppScreens),
 *           fading into the thin divider line it rises out of
 *   bottom: three buyer points as plain columns, parted by thin lines.
 */

export default function Buyers() {
  return (
    <section className={`section ${s.section}`} id="for-buyers" aria-labelledby="for-buyers-title">
      <div className="container">
        <div className={s.panel}>
          <div className={s.top}>
            <Reveal className={s.copy} y={24}>
              <span className={s.pill}>{BUYERS.kicker}</span>
              <h2 className={s.title} id="for-buyers-title">
                {BUYERS.title}
              </h2>
              <p className={s.sub}>{BUYERS.sub}</p>
              <a href={LINKS.signup} className={`btn btn--mint ${s.cta}`}>
                {BUYERS.cta}
                <ArrowRight />
              </a>
            </Reveal>

            <Stage className={s.visual} label="The Drimod app: Make a payment, enter the PayID shared by your vendor to pay securely through escrow. Below, an order paid and held: Flower, ₦10,000, Payment Made.">
              <Phone look="hero" className={s.phone}>
                <BuyerHomeScreen />
              </Phone>
            </Stage>
          </div>

          <ul className={s.points}>
            {BUYERS.points.map((p, i) => {
              const Icon = ICONS[i];
              return (
                <Reveal key={p.title} as="li" className={s.point} delay={i * 0.08} y={16}>
                  <span className={s.icon}>
                    <Icon width={20} height={20} />
                  </span>
                  <h3 className={s.pointTitle}>{p.title}</h3>
                  <p className={s.pointBody}>{p.body}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* one icon per point, in the order of BUYERS.points: nothing extra to pay,
   money locked, protected by a review */
const ICONS = [Check, Lock, ShieldCheck];
