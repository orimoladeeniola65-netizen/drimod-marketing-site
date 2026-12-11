import Image from "next/image";
import { APP } from "@/content/copy";
import { Reveal } from "@/components/ui/motion";
import { Phone } from "@/components/mockups/Phone";
import { VendorScreen } from "@/components/mockups/AppScreens";
import s from "./AppSoon.module.css";

/* Mobile app announcement: dark brand panel, store marks and a Drimod screen in a hand-held phone. */
export default function AppSoon() {
  return (
    <section className={s.section} id="app" aria-labelledby="app-title">
      <div className={`container ${s.grid}`}>
        <Reveal className={s.copy}>
          <span className={s.pill}>{APP.kicker}</span>
          <h2 className={s.title} id="app-title">
            {APP.title}
          </h2>
          <p className={s.sub}>{APP.sub}</p>

          <ul className={s.badges}>
            <li>
              <div className={s.badge} role="img" aria-label="Coming soon on the App Store">
                <Image className={s.logo} src="/store/app-store.svg" alt="" width={32} height={32} />
                <span className={s.badgeText} aria-hidden="true">
                  <small>{APP.appStore.top}</small>
                  <b>{APP.appStore.name}</b>
                </span>
              </div>
            </li>
            <li>
              <div className={s.badge} role="img" aria-label="Coming soon on the Play Store">
                <Image className={s.logo} src="/store/google-play.svg" alt="" width={32} height={32} />
                <span className={s.badgeText} aria-hidden="true">
                  <small>{APP.playStore.top}</small>
                  <b>{APP.playStore.name}</b>
                </span>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal className={s.media} delay={0.12} y={24}>
          <div className={s.handStage} role="img" aria-label="A hand holding a phone displaying the Drimod Transactions screen">
            <Image className={s.hand} src="/app/hand-dark.png" alt="" fill sizes="(max-width: 900px) 145vw, 60vw" />
            <Phone className={s.device}>
              <VendorScreen />
            </Phone>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
