"use client";

import { imgStep1, imgStep2, imgStep3 } from "../../assets/figma";

export function Steps() {
  return (
    <section id="how" className="bg-surface">
      <div className="mx-auto max-w-[1120px] px-5 py-14 md:py-20">
        <div className="text-center">
          <h2 className="font-['Epilogue',sans-serif] text-[clamp(26px,2.6vw,40px)] font-extrabold text-primary-2">
            How it works
          </h2>
          <p className="mx-auto mt-3 max-w-[680px] text-[14px] leading-[22px] text-muted">
            Complete quick actions to earn entries. Winners are selected
            transparently and shipped globally.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              t: "Pick a Giveaway",
              d: "Browse active giveaways and choose your favorite.",
              icon: imgStep1,
            },
            {
              t: "Complete Tasks",
              d: "Do simple actions to earn more entries.",
              icon: imgStep2,
            },
            { t: "Win & Receive", d: "Winners are announced and prizes shipped.", icon: imgStep3 },
          ].map((s) => (
            <div
              key={s.t}
              className="card-pop rounded-[16px] bg-white p-6 shadow-[0px_4px_32px_0px_rgba(0,53,39,0.06)]"
            >
              <img alt="" src={s.icon} className="h-12 w-12" />
              <div className="mt-4 text-[18px] font-extrabold text-[#191c1b]">
                {s.t}
              </div>
                <div className="mt-2 text-[14px] leading-[22px] text-muted">
                {s.d}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

