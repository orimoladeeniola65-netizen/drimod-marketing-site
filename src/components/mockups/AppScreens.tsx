import Image from "next/image";
import s from "./AppScreens.module.css";

/*
 * Drimod app screens rebuilt in code from the supplied app references. Their
 * spacing and type are tuned to stay sharp and readable at phone-mockup size.
 * Standalone screens use Pay ID 829I56T; the hero detail screen follows its
 * reference with Pay ID 78619PW.
 * Sizes are in cqw of the phone (see Phone.module.css), so they scale with it.
 */

function PayIdCard() {
  return (
        <div className={s.payid} data-app-card="">
          <div className={s.payidTop}>
            <span className={s.qr}>
              <Image src="/how/qr-pay-id.png" alt="" width={192} height={192} />
            </span>
            <span>
              <small className={s.eyebrow}>Pay ID</small>
              <b className={s.code}>829I56T</b>
            </span>
          </div>
          <div className={s.actions}>
            <span className={s.btnGhost}>Download</span>
            <span className={s.btnMint}>Share</span>
          </div>
        </div>
  );
}

/** Vendor: the new Pay ID, ready to share (QR, Download, Share) */
export function PayIdScreen() {
  return (
    <div className={s.app}>
      <div className={s.body}>
        <div className={s.detailHeader}>
          <span className={s.detailBack}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M10.5 3 5.5 8l5 5M6 8h8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <b className={s.detailTitle}>Transaction Details</b>
        </div>
        <PayIdCard />
        <div className={s.card} data-app-card="">
          <div className={s.row}>
            <span className={s.mono}>829I56T</span>
            <span className={`${s.pill} ${s.pillWait}`}>Awaiting Payment</span>
          </div>
          <div className={s.row}>
            <span className={s.muted}>Amount</span>
            <b className={s.amount}>₦1,000,000</b>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineCard() {
  return (
        <div className={s.card} data-app-card="">
          <b className={s.cardTitle}>Transaction timeline</b>
          <div className={s.track} aria-hidden="true">
            <span className={`${s.dot} ${s.dotOn}`}>
              <svg viewBox="0 0 16 16">
                <rect x="2" y="4" width="12" height="9" rx="2" fill="currentColor" />
                <rect x="9.5" y="7.5" width="4.5" height="2.5" rx="1" fill="#fff" />
              </svg>
            </span>
            <span className={s.line} />
            <span className={s.dot}>
              <svg viewBox="0 0 16 16">
                <path d="M1.5 4.5h8v6h-8zM9.5 6.5h3l2 2.5v1.5h-5z" fill="currentColor" />
                <circle cx="4.5" cy="11.5" r="1.5" fill="currentColor" />
                <circle cx="12" cy="11.5" r="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className={s.line} />
          </div>
          <b className={s.stepTitle}>Payment pending</b>
          <p className={s.text}>
            Pay <b>₦1,000,000</b> to start this transaction. Your money is held safely in escrow and only released to the
            vendor after you confirm delivery.
          </p>
          <span className={s.btnDark}>Pay ₦1,000,000</span>
        </div>
  );
}

/** Buyer: the Pay ID's escrow timeline, money held until delivery */
export function EscrowScreen() {
  return (
    <div className={s.app}>
      <div className={s.body}>
        <TimelineCard />
      </div>
    </div>
  );
}

function TransactionPayIdCard({ payId }: { payId: string }) {
  return (
    <div className={`${s.payid} ${s.transactionPayid}`}>
      <div className={`${s.payidTop} ${s.transactionPayidTop}`}>
        <span className={s.transactionQr} role="img" aria-label={`QR code for Pay ID ${payId}`} />
        <span className={s.transactionIdArea}>
          <small className={s.eyebrow}>Pay ID</small>
          <span className={s.transactionCodeRow}>
            <b className={`${s.code} ${s.transactionCode}`}>{payId}</b>
            <span className={s.copyIcon} aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <rect x="5" y="2.5" width="8" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3 5.5v7A1.5 1.5 0 0 0 4.5 14h6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
          </span>
        </span>
      </div>
      <div className={`${s.actions} ${s.transactionActions}`}>
        <span className={s.btnGhost}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 2.5v7m0 0 2.5-2.5M8 9.5 5.5 7M3 11v2h10v-2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Download
        </span>
        <span className={s.btnMint}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M9.5 3 14 7.5l-4.5 4.5v-2.6C5.9 9.4 3.8 10.7 2 13c.5-4.2 2.8-6.3 7.5-6.5V3Z" fill="currentColor" />
          </svg>
          Share
        </span>
      </div>
    </div>
  );
}

function TransactionTimelineCard() {
  return (
    <div className={`${s.card} ${s.detailTimelineCard}`}>
      <div className={s.detailTimeline}>
        <div className={s.detailStep}>
          <span className={`${s.detailStepIcon} ${s.detailStepIconActive}`} aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <rect x="2" y="4" width="12" height="9" rx="2" fill="currentColor" />
              <rect x="9.5" y="7.5" width="4.5" height="2.5" rx="1" fill="#fff" />
            </svg>
          </span>
          <div className={s.detailStepContent}>
            <b className={s.detailStepTitle}>Payment pending</b>
            <p className={s.detailStepText}>Nothing has been paid yet. You can cancel until the buyer pays.</p>
            <span className={s.detailCancel}>Cancel transaction</span>
          </div>
        </div>
        <div className={s.detailStep}>
          <span className={s.detailStepIcon} aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M1.5 4.5h8v6h-8zM9.5 6.5h3l2 2.5v1.5h-5z" fill="currentColor" />
              <circle cx="4.5" cy="11.5" r="1.5" fill="currentColor" />
              <circle cx="12" cy="11.5" r="1.5" fill="currentColor" />
            </svg>
          </span>
          <div className={s.detailStepContent}>
            <b className={s.detailStepTitle}>Awaiting delivery confirmation</b>
            <p className={s.detailStepText}>After the buyer pays, deliver the item and confirm with the buyer&apos;s OTP.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Buyer: transaction details based on the supplied app reference. */
export function PayIdPageScreen({ payId }: { payId: string }) {
  return (
    <div className={`${s.app} ${s.transactionDetailsApp}`}>
      <div className={`${s.body} ${s.detailBody}`}>
        <div className={s.detailHeader}>
          <span className={s.detailBack}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M10.5 3 5.5 8l5 5M6 8h8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <b className={s.detailTitle}>Transaction Details</b>
        </div>
        <TransactionPayIdCard payId={payId} />
        <TransactionTimelineCard />
      </div>
    </div>
  );
}

/**
 * Buyer: "Make a payment". The hero demo types the Pay ID into the field
 * (value, caret) and taps Continue (pressed, tap).
 */
export function MakePaymentScreen({
  value = "",
  caret = false,
  pressed = false,
  tap = false,
  compact = false,
}: {
  value?: string;
  caret?: boolean;
  pressed?: boolean;
  tap?: boolean;
  compact?: boolean;
}) {
  return (
    <div className={`${s.app} ${s.transactionsApp} ${compact ? s.compactPaymentApp : ""}`}>
      <div className={s.body}>
        <div className={s.pageHead}>
          <b className={s.pageTitle}>Transactions</b>
          <p className={`${s.text} ${s.pageSub}`}>Track every escrow payment from the moment you pay to the moment your vendor is paid.</p>
        </div>

        <div className={s.pay}>
          <b className={s.payTitle}>Make a payment</b>
          <p className={s.paySub}>Enter the PayID shared by your vendor to pay securely through escrow.</p>
          <div className={s.field}>
            <svg className={s.search} viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span className={value ? s.value : s.placeholder}>
              {value || "Enter PayID"}
              {caret && <i className={s.caret} />}
            </span>
            <span className={`${s.go} ${pressed ? s.goPressed : ""}`}>
              Continue
              <svg className={s.goArrow} viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {tap && <i className={s.tap} />}
            </span>
          </div>
        </div>

        <div className={`${s.card} ${compact ? s.compactHistory : ""}`} data-app-card="">
          <div className={s.searchRow}>
            <span className={s.searchPrompt}>
              <svg className={s.search} viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className={s.muted}>Search with PayID</span>
            </span>
            <span className={s.btnSmall}>Search</span>
          </div>
          <div className={s.filters}>
            <span className={s.filterOn}>All</span>
            <span>Pending</span>
            <span>Paid</span>
            <span>Delivered</span>
          </div>
          <div className={s.sortRow}>
            <span className={s.muted}>Sort by</span>
            <span className={s.sortControl}>
              Date
              <svg className={s.sortChevron} viewBox="0 0 16 16" aria-hidden="true">
                <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
          {compact ? <CompactTransactionRows /> : <TransactionRows />}
        </div>
      </div>
    </div>
  );
}

/**
 * Buyer: their home screen, "Make a payment" above their orders, with the
 * first order paid and held ("Payment Made").
 */
export function BuyerHomeScreen() {
  return <MakePaymentScreen />;
}

const BUYER_TRANSACTIONS = [
  { id: "9W20R60", item: "Flower", amount: "₦10,000", date: "31/07/2026" },
  { id: "9628Q9U", item: "Premium bone straight", amount: "₦150,000", date: "30/07/2026" },
];

function TransactionRows() {
  return (
    <div className={s.transactions}>
      {BUYER_TRANSACTIONS.map((transaction) => (
        <div key={transaction.id} className={`${s.card} ${s.tx} ${s.txInset}`}>
          <div className={s.row}>
            <span className={s.mono}>{transaction.id}</span>
            <b className={s.amount}>{transaction.amount}</b>
          </div>
          <div className={s.row}>
            <b className={s.txItem}>{transaction.item}</b>
            <span className={`${s.pill} ${s.pillPaid}`}>Payment Made</span>
          </div>
          <span className={s.muted}>Vendor: John Doe · {transaction.date}</span>
        </div>
      ))}
    </div>
  );
}

function CompactTransactionRows() {
  return (
    <div className={s.compactTransactions}>
      {BUYER_TRANSACTIONS.map((transaction) => (
        <div key={transaction.id} className={s.compactTransaction}>
          <div className={s.compactTransactionTop}>
            <b>{transaction.item}</b>
            <b className={s.compactAmount}>{transaction.amount}</b>
          </div>
          <div className={s.compactTransactionMeta}>
            <span className={s.compactId}>{transaction.id}</span>
            <span className={`${s.pill} ${s.pillPaid} ${s.compactPill}`}>Payment Made</span>
          </div>
          <span className={s.compactVendor}>Vendor: John Doe · {transaction.date}</span>
        </div>
      ))}
    </div>
  );
}

/** Vendor: the transaction summary once the buyer confirms */
export function SummaryCard({ className }: { className?: string }) {
  return (
    <div className={`${s.summary} ${className ?? ""}`}>
      <b className={s.sumTitle}>Transaction summary</b>
      <div className={s.sumRow}>
        <span>Amount</span>
        <b>₦1,000,000</b>
      </div>
      <div className={s.sumRow}>
        <span>
          Commission
          <small>3% capped at ₦5,000</small>
        </span>
        <b>− ₦5,000</b>
      </div>
      <div className={`${s.sumRow} ${s.sumTotal}`}>
        <span>You will receive</span>
        <b>₦995,000</b>
      </div>
    </div>
  );
}

/** Summary screen without the website header, for the phone mockups. */
export function SummaryScreen() {
  return (
    <div className={s.app}>
      <div className={s.body}>
        <SummaryCard />
      </div>
    </div>
  );
}

/** Buyer: transactions filtered to Delivered (rows as in the real app) */
const DELIVERED = [
  { id: "0T68B75", item: "Bone straight wig", date: "30/07/2026", amount: "₦160,000" },
  { id: "V8548Z5", item: "Bone straight wig", date: "26/07/2026", amount: "₦150,000" },
  { id: "6483AU0", item: "iPhone 16 Pro Max", date: "25/06/2026", amount: "₦450,000" },
];
export function DeliveredScreen({ rows = DELIVERED.length }: { rows?: number }) {
  return (
    <div className={s.app}>
      <div className={s.body}>
        <div className={s.card} data-app-card="">
          <div className={s.searchRow}>
            <span className={s.muted}>Search with PayID</span>
            <span className={s.btnSmall}>Search</span>
          </div>
          <div className={s.filters}>
            <span>All</span>
            <span>Pending</span>
            <span>Paid</span>
            <span className={s.filterOn}>Delivered</span>
          </div>
        </div>
        {DELIVERED.slice(0, rows).map((t) => (
          <div key={t.id} className={`${s.card} ${s.tx}`} data-app-card="">
            <div className={s.row}>
              <span className={s.mono}>{t.id}</span>
              <span className={`${s.pill} ${s.pillDone}`}>Delivered</span>
            </div>
            <b className={s.txItem}>{t.item}</b>
            <div className={s.row}>
              <span className={s.muted}>{t.date}</span>
              <b className={s.amount}>{t.amount}</b>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Vendor: the Transactions page with the Create PayID action. */
export function VendorScreen() {
  return (
    <div className={s.app}>
      <div className={s.body}>
        <div className={s.pageHead}>
          <b className={s.pageTitle}>Transactions</b>
          <p className={s.text}>Track every escrow payment from the moment a buyer pays to the moment you are paid out.</p>
        </div>
        <div className={s.create} data-app-card="">
          <span className={s.createPlus} aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span className={s.createText}>
            <b>Create PayID</b>
            <small>Generate a link for a new sale</small>
          </span>
          <span className={s.createGo} aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <div className={s.card} data-app-card="">
          <div className={s.searchRow}>
            <span className={s.muted}>Search with PayID</span>
            <span className={s.btnSmall}>Search</span>
          </div>
          <div className={s.filters}>
            <span className={s.filterOn}>All</span>
            <span>Pending</span>
            <span>Paid</span>
            <span>Delivered</span>
          </div>
          <div className={`${s.card} ${s.tx} ${s.txInset}`}>
            <div className={s.row}>
              <span className={s.mono}>958SW36</span>
              <span className={`${s.pill} ${s.pillWait}`}>Awaiting Payment</span>
            </div>
            <b className={s.txItem}>Wares</b>
            <div className={s.row}>
              <span className={s.muted}>07/12/2026</span>
              <b className={s.amount}>₦500,000</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
