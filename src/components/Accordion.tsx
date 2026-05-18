import { useId, useState } from "react";
import { imgFaqChevronDown, imgFaqChevronUp } from "../assets/figma";

export type AccordionItem = {
  q: string;
  a: string;
};

export function Accordion({ items }: { items: AccordionItem[] }) {
  const baseId = useId();
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="space-y-4">
      {items.map((it, idx) => {
        const open = idx === openIdx;
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;
        const isPrimary = idx === 0;
        return (
          <div
            key={it.q}
            className="overflow-hidden rounded-[8px] bg-surface-2 shadow-[0px_4px_32px_0px_rgba(0,53,39,0.04)]"
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIdx((v) => (v === idx ? -1 : idx))}
              className={[
                "flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:p-6",
                isPrimary ? "bg-primary text-white" : "text-text",
              ].join(" ")}
            >
              <span className="font-['Manrope',sans-serif] text-[clamp(16px,1.15vw,18px)] font-bold leading-[28px]">
                {it.q}
              </span>
              <img
                alt=""
                className="h-[7.4px] w-[12px] shrink-0"
                src={open ? imgFaqChevronUp : imgFaqChevronDown}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={open ? "bg-surface-2 p-6 pt-0" : "hidden"}
            >
              <p className="font-['Manrope',sans-serif] text-[clamp(14px,1.05vw,16px)] leading-[26px] text-muted">
                {it.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

