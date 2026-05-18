"use client";

import { imgFinalCtaArt } from "../../assets/figma";

export function Cta() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-[1120px] px-5 py-10">
        <div className="overflow-hidden rounded-[18px] bg-primary text-white shadow-[0px_24px_80px_rgba(0,0,0,0.18)] ring-1 ring-black/10">
          <div className="grid grid-cols-1 items-center gap-10 px-6 py-10 md:grid-cols-2 md:px-10 md:py-12">
            <div>
              <h2 className="font-['Epilogue',sans-serif] text-[clamp(30px,3vw,46px)] font-extrabold leading-[1.05]">
                Ready to Join Your First Giveaway?
              </h2>
              <p className="mt-4 max-w-[520px] text-[14px] leading-[22px] text-white/80">
                Join over 12,000 users who are already earning points and winning
                premium rewards every single week.
              </p>
              <div className="mt-8">
                <button className="btn-modern rounded-[12px] bg-accent px-6 py-3 text-[14px] font-extrabold text-[#241a00]">
                  Create Free Account
                </button>
              </div>
            </div>

            <div className="relative h-[300px] w-full md:h-[380px]">
              <img alt="" src={imgFinalCtaArt} className="absolute inset-0 h-full w-full object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

