"use client";

import { imgGlobeStatsBg } from "../../assets/figma";

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div className="absolute inset-0 opacity-60">
        <img
          alt=""
          src={imgGlobeStatsBg}
          className="absolute left-1/2 top-0 h-full w-[1600px] max-w-none -translate-x-1/2 object-cover"
        />
      </div>
      <div className="relative mx-auto flex w-full max-w-[1120px] flex-col items-center px-5 py-14 md:py-20">
        <h3 className="text-center font-['Epilogue',sans-serif] text-[clamp(28px,2.8vw,40px)] font-extrabold text-accent">
          Let the number speak for us
        </h3>
        <p className="mx-auto mt-3 max-w-[780px] text-center text-[14px] leading-[1.5] text-white/80">
          Over the years we’ve provided millions of players with tickets to
          lotteries across the globe and enjoyed having more than one million
          winners.
        </p>
        <div className="mt-10 grid w-full grid-cols-1 gap-10 text-center md:grid-cols-3">
          {[
            { v: "12,000+", l: "Verified Users" },
            { v: "98%", l: "Customer Satisfaction" },
            { v: "13", l: "Years on the Market" },
          ].map((s) => (
            <div key={s.l}>
              <div className="pb-1 text-[clamp(52px,4.8vw,60px)] font-extrabold leading-[1.02] text-white [text-shadow:0px_2px_18px_rgba(0,0,0,0.35)]">
                {s.v}
              </div>
              <div className="mt-4 text-[16px] font-semibold leading-[24px] text-white">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

