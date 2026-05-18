"use client";

import { useMemo } from "react";
import { Accordion } from "../Accordion";

export function Faq() {
  const faqs = useMemo(
    () => [
      {
        q: "How do I enter a giveaway?",
        a: "Pick a giveaway, complete the listed tasks, and your entries are added automatically.",
      },
      {
        q: "Is it really free?",
        a: "Yes—entries are earned by completing simple actions. No purchase required.",
      },
      {
        q: "How are winners selected?",
        a: "Winners are selected fairly with transparent, auditable selection processes.",
      },
      {
        q: "Do you ship globally?",
        a: "Yes—eligible prizes are shipped globally, depending on giveaway rules.",
      },
    ],
    []
  );

  return (
    <section id="faq" className="bg-surface">
      <div className="mx-auto max-w-[1120px] px-5 py-14 md:py-20">
        <div className="mx-auto max-w-[768px] text-center">
          <h2 className="font-['Epilogue',sans-serif] text-[clamp(26px,2.6vw,40px)] font-extrabold text-primary-2">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-[14px] leading-[22px] text-muted">
            Everything you need to know about entries, selection, and shipping.
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-[768px]">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}

