import Image from "next/image";
import s from "./HeroScreens.module.css";

const LAPTOP_PHOTOS = [
  "/hero/transaction-laptop-01.jpg",
  "/hero/transaction-laptop-02.jpg",
  "/hero/transaction-laptop-03.jpg",
];

/*
 * The hero's transaction detail screen is rebuilt from the supplied reference
 * so it stays sharp inside the mockup. The payment screen is shared with the
 * For Buyers mockup in AppScreens.tsx. Sizes follow the 1179px-wide capture
 * in units of --u, keeping the app's proportions at every phone size. The
 * phone status bar, Drimod logo bar and Safari address pill are handled by
 * the surrounding phone mockup.
 */

const Wallet = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2 5.2A1.7 1.7 0 0 1 3.7 3.5h7.6a1.5 1.5 0 0 1 1.5 1.5v.3H3.9a.6.6 0 0 0 0 1.2H13a1 1 0 0 1 1 1v4.8a1.7 1.7 0 0 1-1.7 1.7H3.7A1.7 1.7 0 0 1 2 12.3Z" fill="currentColor" />
    <rect x="10.4" y="8.6" width="2" height="1.6" rx=".8" fill="#fff" />
  </svg>
);
const Truck = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M1.5 4.2c0-.4.3-.7.7-.7h7c.4 0 .7.3.7.7v6.3H1.5ZM10.4 6h2.3l1.8 2.3v2.2h-4.1Z" fill="currentColor" />
    <circle cx="4.4" cy="11.4" r="1.5" fill="currentColor" />
    <circle cx="12" cy="11.4" r="1.5" fill="currentColor" />
  </svg>
);

/** Buyer: the transaction details that open after Continue. */
export function HeroTransactionDetails({ payId, amount }: { payId: string; amount: string }) {
  return (
    <div className={s.root}>
      <div className={`${s.page} ${s.detailsPage}`}>
        <div className={s.head}>
          <span className={s.back}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M7 3.5 2.5 8 7 12.5M3 8h10.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <b className={s.headTitle}>Transaction Details</b>
        </div>

        <section className={s.idCard}>
          <div className={s.idTop}>
            <span className={s.qr}>
              <Image src="/how/qr-pay-id.png" alt="" width={192} height={192} />
            </span>
            <span className={s.idText}>
              <small>Pay ID</small>
              <span className={s.idRow}>
                <b>{payId}</b>
                <span className={s.copy}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M6 2h5.5L14 4.5V11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z" fill="currentColor" />
                    <path d="M3.5 5v8.5h7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </span>
          </div>
          <div className={s.idActions}>
            <span className={s.download}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 2v7.5m0 0 3-3m-3 3-3-3M2.5 11.5v2h11v-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download
            </span>
            <span className={s.share}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M9.5 2.5 14.5 7l-5 4.5V9C5.8 9 3.6 10.2 1.8 13c.6-4.4 3-6.6 7.7-6.9Z" fill="currentColor" />
              </svg>
              Share
            </span>
          </div>
        </section>

        <section className={s.timeline}>
          <div className={s.tlHead}>
            <b>Transaction timeline</b>
            <span className={s.tlNav}>
              <i>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m10 3.5-4.5 4.5 4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </i>
              <i>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </i>
            </span>
          </div>
          <div className={s.track}>
            <div className={s.stepper}>
              <span className={s.stopOn}><Wallet /></span>
              <span className={s.line} />
              <span className={s.stop}><Truck /></span>
              <span className={s.line} />
            </div>
            <div className={s.steps}>
              <div>
                <b className={s.stepTitle}>Payment pending</b>
                <p className={s.stepText}>
                  Pay <b>{amount}</b> to start this transaction. Your money is held safely in escrow and only released to the vendor after you confirm delivery.
                </p>
                <span className={s.payBtn}>
                  <Wallet />
                  Pay {amount}
                </span>
              </div>
              <div>
                <b className={s.stepTitle}>Delivery confirmation</b>
                <p className={s.stepText}>After you pay, the vendor delivers and confirms with your OTP.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={s.photos}>
          {LAPTOP_PHOTOS.map((src) => (
            <span key={src} className={s.photo}>
              <Image src={src} alt="" fill sizes="90px" />
            </span>
          ))}
        </section>
      </div>
    </div>
  );
}
