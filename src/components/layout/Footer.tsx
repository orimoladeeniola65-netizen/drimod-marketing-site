"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FOOTER, SUPPORT } from "@/content/copy";
import socialIcons from "@/content/social-icons.json";
import { Check, Close, Copy, Headset, Mail } from "@/components/ui/icons";
import Wordmark from "@/components/layout/Wordmark";
import s from "./Footer.module.css";

type Which = "privacy" | "terms" | "support" | null;

export default function Footer({ privacyHtml, termsHtml }: { privacyHtml: string; termsHtml: string }) {
  const [open, setOpen] = useState<Which>(null);
  const icons = socialIcons as Record<string, { viewBox: string; inner: string }>;

  return (
    <footer className={`${s.footer} on-dark`}>
      <div className={`container ${s.grid}`}>
        <div className={s.brand}>
          <Wordmark tone="light" />
          <p className={s.about}>{FOOTER.about}</p>
          <p className={s.address}>{FOOTER.address}</p>
        </div>

        <nav className={s.col} aria-label={FOOTER.product.title}>
          <h3 className={s.colTitle}>{FOOTER.product.title}</h3>
          <ul>
            {FOOTER.product.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={s.link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={s.col} aria-label={FOOTER.company.title}>
          <h3 className={s.colTitle}>{FOOTER.company.title}</h3>
          <ul>
            <li>
              <button type="button" className={s.link} onClick={() => setOpen("privacy")}>
                {FOOTER.company.privacy}
              </button>
            </li>
            <li>
              <button type="button" className={s.link} onClick={() => setOpen("terms")}>
                {FOOTER.company.terms}
              </button>
            </li>
            <li>
              <button type="button" className={s.link} onClick={() => setOpen("support")}>
                {FOOTER.company.support}
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <div className={`container ${s.bottom}`}>
        <p>{FOOTER.copyright}</p>
        <ul className={s.social}>
          {FOOTER.social.map((so) => (
            <li key={so.label}>
              <a href={so.href} target="_blank" rel="noopener noreferrer" aria-label={so.label}>
                <svg
                  viewBox={icons[so.label].viewBox}
                  width="18"
                  height="18"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: icons[so.label].inner }}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* oversized, softly faded watermark from the supplied logo artwork */}
      <div className={s.giant} aria-hidden="true">
        <svg className={s.logoFilters} aria-hidden="true">
          <defs>
            <filter id="footer-logo-watermark" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1
                        0 0 0 0 1
                        0 0 0 0 1
                        -0.2126 -0.7152 -0.0722 0 1"
              />
            </filter>
          </defs>
        </svg>
        <div className={s.giantCrop}>
          <Image
            src="/drimod.png"
            alt=""
            width={5720}
            height={1907}
            sizes="(max-width: 1739px) 161vw, 2800px"
            className={s.giantLogo}
          />
        </div>
      </div>

      <Modal open={open === "privacy"} onClose={() => setOpen(null)} title={FOOTER.company.privacy} wide>
        <div className={s.legal} dangerouslySetInnerHTML={{ __html: privacyHtml }} />
      </Modal>
      <Modal open={open === "terms"} onClose={() => setOpen(null)} title={FOOTER.company.terms} wide>
        <div className={s.legal} dangerouslySetInnerHTML={{ __html: termsHtml }} />
      </Modal>
      <Modal open={open === "support"} onClose={() => setOpen(null)} title={SUPPORT.title} support>
        <SupportBody onClose={() => setOpen(null)} />
      </Modal>
    </footer>
  );
}

/* ------------------------------------------------------------- Modal */
function Modal({
  open,
  onClose,
  title,
  children,
  wide,
  support,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
  support?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!open && d.open) d.close();
    if (!open) document.body.style.overflow = "";
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`${s.dialog} ${wide ? s.dialogWide : ""}`}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {open && (
        <div className={s.dialogPanel}>
          {support ? (
            <div className={s.supportHead}>
              <span className={s.supportIcon}>
                <Headset />
              </span>
              <div>
                <h3 className={s.dialogTitle}>{SUPPORT.title}</h3>
                <p className={s.supportSub}>{SUPPORT.sub}</p>
              </div>
              <button type="button" className={s.close} aria-label="Close" onClick={onClose}>
                <Close />
              </button>
            </div>
          ) : (
            <header className={s.dialogHead}>
              <h3 className={s.dialogTitle}>{title}</h3>
              <button type="button" className={s.close} aria-label="Close" onClick={onClose}>
                <Close />
              </button>
            </header>
          )}
          <div className={support ? s.supportBody : s.dialogBody}>{children}</div>
          {!support && (
            <footer className={s.dialogFoot}>
              <button type="button" className="btn btn--dark btn--sm" onClick={onClose}>
                {SUPPORT.close}
              </button>
            </footer>
          )}
        </div>
      )}
    </dialog>
  );
}

function SupportBody({ onClose }: { onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <>
      <div className={s.emailCard}>
        <div className={s.emailInfo}>
          <span className={s.emailIcon}>
            <Mail />
          </span>
          <div>
            <small>{SUPPORT.emailLabel}</small>
            <b>{SUPPORT.email}</b>
          </div>
        </div>
        <div className={s.emailActions}>
          <a
            href={`mailto:${SUPPORT.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--dark btn--sm"
          >
            {SUPPORT.send}
          </a>
          <button type="button" className={s.copyBtn} aria-label="Copy email" onClick={copy}>
            {copied ? <Check /> : <Copy />}
          </button>
        </div>
      </div>
      <div className={s.supportFoot}>
        <button type="button" className="btn btn--outline btn--sm" onClick={onClose}>
          {SUPPORT.close}
        </button>
      </div>
    </>
  );
}
