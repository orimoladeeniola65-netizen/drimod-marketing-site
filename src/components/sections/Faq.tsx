"use client";

import { useId, useState } from "react";
import { FAQ, SUPPORT } from "@/content/copy";
import { Reveal } from "@/components/ui/motion";
import s from "./Faq.module.css";

/*
 * FAQ, after payd.io ("Common questions"): heading on the left; on the right a
 * pill tab bar (General / Buyers / Vendors, 4-5 questions each) above a plain accordion with + icons.
 * Its own section with its own background, clearly apart from Pricing.
 */
type TabId = (typeof FAQ.tabs)[number]["id"];

export default function Faq() {
  const [tab, setTab] = useState<TabId>("general");
  const has = (it: (typeof FAQ.items)[number], id: TabId) => (it.tags as readonly string[]).includes(id);
  const [open, setOpen] = useState<string | null>(FAQ.items.find((it) => has(it, "general"))!.q);
  const uid = useId();

  const items = FAQ.items.filter((it) => has(it, tab));

  const pick = (id: TabId) => {
    setTab(id);
    const first = FAQ.items.find((it) => has(it, id));
    setOpen(first ? first.q : null);
  };

  return (
    <section className={`section ${s.section}`} id="faq" aria-labelledby="faq-title">
      <div className={`container ${s.grid}`}>
        <Reveal as="header" className={s.head}>
          <span className={s.pill}>{FAQ.kicker}</span>
          <h2 className={s.title} id="faq-title">
            {FAQ.title}
          </h2>
          <p className={s.intro}>
            {FAQ.intro}{" "}
            <a className={s.email} href={`mailto:${SUPPORT.email}`}>
              {SUPPORT.email}
            </a>{" "}
            and a real person will reply.
          </p>
        </Reveal>

        <Reveal className={s.body} delay={0.08}>
          <div className={s.tabs} role="tablist" aria-label="Question topics">
            {FAQ.tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`${uid}-tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`${uid}-panel`}
                className={tab === t.id ? s.tabOn : ""}
                onClick={() => pick(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <ul className={s.list} id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`}>
            {items.map((it, i) => {
              const isOpen = open === it.q;
              const aid = `${uid}-a-${i}`;
              return (
                <li key={it.q} className={`${s.item} ${isOpen ? s.open : ""}`}>
                  <h3 className={s.qWrap}>
                    <button
                      type="button"
                      className={s.q}
                      aria-expanded={isOpen}
                      aria-controls={aid}
                      onClick={() => setOpen(isOpen ? null : it.q)}
                    >
                      <span>{it.q}</span>
                      <i className={s.icon} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={aid} className={s.panel}>
                    <div className={s.panelInner}>
                      <p className={s.a}>{it.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
