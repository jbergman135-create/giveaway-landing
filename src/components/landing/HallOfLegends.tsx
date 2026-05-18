"use client";

import { useState } from "react";

const LEGEND_ROWS: [string, string, string, string, string][] = [
  ["#1", "Sarah Johnson", "Luxury Watch Collection", "$12,450", "Mar 12, 2024"],
  ["#2", "Michael Chen", "iPhone 15 Pro Max", "$1,199", "Mar 10, 2024"],
  ["#3", "Emma Rodriguez", "MacBook Air M2", "$1,099", "Mar 08, 2024"],
  ["#4", "David Wilson", "Dyson Airwrap Multi-styler", "$599", "Mar 05, 2024"],
  ["#5", "Jessica Lee", "Canon EOS R6 Mark II", "$2,499", "Mar 01, 2024"],
  ["#6", "Robert Brown", "PlayStation 5 Bundle", "$550", "Feb 28, 2024"],
  ["#7", "Olivia Martinez", "AirPods Max", "$549", "Feb 25, 2024"],
  ["#8", "James Taylor", "Bose QuietComfort Ultra", "$429", "Feb 22, 2024"],
];

export function HallOfLegends() {
  const [selectedLegendRow, setSelectedLegendRow] = useState(0);

  return (
    <section id="winners" className="bg-surface">
      <div className="mx-auto max-w-[1120px] px-5 py-14 md:py-20">
        <div className="text-center">
          <h2 className="font-['Epilogue',sans-serif] text-[clamp(26px,2.6vw,40px)] font-extrabold text-primary-2">
            Hall of Legends
          </h2>
          <p className="mx-auto mt-3 max-w-[760px] text-[14px] leading-[22px] text-muted">
            Real people. Real luxury. Our most recent grand prize winners.
          </p>
        </div>

        {/* Mobile: stacked cards (5-column grid is unreadable on narrow viewports) */}
        <div className="mt-8 space-y-3 md:hidden">
          {LEGEND_ROWS.map((r, idx) => {
            const selected = idx === selectedLegendRow;
            return (
              <button
                key={r.join("|")}
                type="button"
                onClick={() => setSelectedLegendRow(idx)}
                className={[
                  "w-full rounded-[14px] border border-[#003527]/10 bg-white p-4 text-left shadow-[0px_6px_24px_rgba(0,53,39,0.06)]",
                  "transition-[background-color,box-shadow] duration-150 ease-out",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98e4c1]",
                  selected ? "bg-[#e8f3ee] ring-2 ring-[#98e4c1]/40" : "hover:bg-[#f1fbf6]",
                ].join(" ")}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[15px] font-extrabold text-primary-2">{r[0]}</span>
                  <span className="shrink-0 text-[12px] font-semibold text-muted">{r[4]}</span>
                </div>
                <div className="mt-2 text-[15px] font-semibold text-[#191c1b]">{r[1]}</div>
                <div className="mt-1 text-[14px] leading-snug text-[#2b3330]">{r[2]}</div>
                <div className="mt-2 text-[14px] font-semibold text-primary">{r[3]}</div>
              </button>
            );
          })}
        </div>

        {/* md+: data table */}
        <div className="mt-8 hidden overflow-hidden rounded-[16px] border border-[#003527]/10 bg-white shadow-[0px_10px_40px_rgba(0,53,39,0.08)] md:block">
          <div className="grid grid-cols-[1.15fr_1.6fr_2.2fr_1fr_1.3fr] bg-[#f2f4f2] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#6d7a75]">
            <div>Position</div>
            <div>Winner</div>
            <div>Prize</div>
            <div>Value</div>
            <div>Date</div>
          </div>
          {LEGEND_ROWS.map((r, idx) => {
            const selected = idx === selectedLegendRow;
            const rowBg = selected
              ? "bg-[#e8f3ee] text-[#0b2a22]"
              : idx % 2 === 0
                ? "bg-white text-[#191c1b]"
                : "bg-[rgba(230,233,231,0.30)] text-[#191c1b]";
            return (
              <button
                key={r.join("|")}
                type="button"
                onClick={() => setSelectedLegendRow(idx)}
                className={[
                  "grid w-full grid-cols-[1.15fr_1.6fr_2.2fr_1fr_1.3fr] border-t border-[rgba(191,201,195,0.12)] text-left",
                  "transition-[background-color,transform] duration-150 ease-out",
                  "hover:-translate-y-[0.5px] hover:bg-[#f1fbf6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#98e4c1]",
                  rowBg,
                ].join(" ")}
              >
                <div className="min-w-0 px-4 py-4 text-[15px] font-extrabold sm:px-6 sm:py-5 sm:text-[16px]">
                  {r[0]}
                </div>
                <div className="min-w-0 px-4 py-4 text-[15px] font-semibold sm:px-6 sm:py-5 sm:text-[16px]">
                  {r[1]}
                </div>
                <div className="min-w-0 px-4 py-4 text-[15px] text-[#2b3330] sm:px-6 sm:py-5 sm:text-[16px]">
                  {r[2]}
                </div>
                <div className="min-w-0 px-4 py-4 text-[15px] font-medium sm:px-6 sm:py-5 sm:text-[16px]">
                  {r[3]}
                </div>
                <div className="min-w-0 px-4 py-4 text-[15px] sm:px-6 sm:py-5 sm:text-[16px]">{r[4]}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
