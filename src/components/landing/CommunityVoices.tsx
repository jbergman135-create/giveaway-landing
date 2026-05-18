"use client";

import { imgNextArrow, imgQuoteIcon, imgUser, imgUser1 } from "../../assets/figma";

export function CommunityVoices() {
  return (
    <section className="bg-surface-2">
      <div className="mx-auto max-w-[1120px] px-5 py-14 md:py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-['Epilogue',sans-serif] text-[clamp(26px,2.6vw,40px)] font-extrabold text-primary-2">
              Community Voices
            </h2>
            <p className="mt-2 text-[14px] leading-[22px] text-muted">
              What participants say about the experience.
            </p>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <button className="btn-modern grid h-10 w-10 place-items-center rounded-[12px] bg-white shadow-[0px_8px_20px_rgba(0,53,39,0.10)]">
              <img alt="" src={imgNextArrow} className="h-4 w-4 rotate-180" />
            </button>
            <button className="btn-modern grid h-10 w-10 place-items-center rounded-[12px] bg-white shadow-[0px_8px_20px_rgba(0,53,39,0.10)]">
              <img alt="" src={imgNextArrow} className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {[
            {
              t: `"I never thought these sites were real until my AirPods Pro arrived. The tasks are actually fun and take no time at all."`,
              name: "Marcus K.",
              role: "Verified Winner",
              user: imgUser,
            },
            {
              t: `"The most transparent platform I've used. I can see the drawings happen and tracking my entries is super clear."`,
              name: "Linda S.",
              role: "Community Member",
              user: imgUser1,
            },
          ].map((x) => (
            <div
              key={x.name}
              className="relative rounded-[16px] bg-white p-10 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.10),0px_8px_10px_-6px_rgba(0,0,0,0.10)]"
            >
              <div className="absolute -top-5 left-10 grid h-10 w-10 place-items-center rounded-[12px] bg-accent">
                <span className="font-['Manrope',sans-serif] text-[20px] font-extrabold text-[#241a00]">
                  “
                </span>
              </div>

              <div className="flex gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <img key={i} alt="" className="h-[18px] w-[18px]" src={imgQuoteIcon} />
                ))}
              </div>

              <p className="mt-4 font-['Manrope',sans-serif] text-[18px] font-semibold leading-[28px] text-[#191c1b]">
                {x.t}
              </p>

              <div className="mt-6 flex items-center gap-4">
                <div className="h-12 w-12 overflow-hidden rounded-[12px] bg-[#064e3b]">
                  <img alt="" className="h-full w-full object-cover" src={x.user} />
                </div>
                <div>
                  <div className="text-[16px] font-extrabold text-[#191c1b]">
                    {x.name}
                  </div>
                  <div className="mt-1 text-[13px] font-semibold text-[#4b5a55]">
                    {x.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

