import { LINKS, VENDORS } from "@/content/copy";
import { Reveal } from "@/components/ui/motion";
import { ArrowRight, LinkIcon, Receipt, ShieldCheck } from "@/components/ui/icons";
import { Phone, Stage } from "@/components/mockups/Phone";
import { VendorScreen } from "@/components/mockups/AppScreens";
import s from "./Vendors.module.css";

/*
 * For vendors: the vendor's Transactions screen on the left, with copy,
 * action and three numbered benefits on the right.
 */
export default function Vendors() {
  return (
    <section className={`section ${s.section}`} id="for-vendors" aria-labelledby="for-vendors-title">
      <div className={`container ${s.grid}`}>
        <div className={s.copy}>
          <Reveal>
            <span className={s.pill}>{VENDORS.kicker}</span>
            <h2 className={s.title} id="for-vendors-title">
              {VENDORS.title}
            </h2>
            <p className={s.sub}>{VENDORS.sub}</p>
            <a href={LINKS.signup} className={`btn btn--dark ${s.cta}`}>
              {VENDORS.cta}
              <ArrowRight />
            </a>
          </Reveal>

          <ul className={s.points}>
            {VENDORS.points.map((p, i) => {
              const Icon = ICONS[i];
              return (
                <Reveal as="li" key={p.title} className={s.point} delay={0.08 + i * 0.07} y={12}>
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

        <Reveal className={s.frameWrap}>
          <Stage
            className={s.frame}
            label="The Drimod vendor Transactions screen: Create PayID, search, and an order of Wares awaiting payment, ₦500,000."
          >
            <Phone look="hero" className={s.phone}>
              <VendorScreen />
            </Phone>
          </Stage>
        </Reveal>
      </div>
    </section>
  );
}

/* a link per sale, the money held safe, a receipt for every payout */
const ICONS = [LinkIcon, ShieldCheck, Receipt];
