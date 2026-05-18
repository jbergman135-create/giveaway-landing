"use client";

import {
  imgAntiBotIcon,
  imgFairplayMark,
  imgScalingIcon,
  imgTransparentIcon,
  imgTrustCheck,
} from "../../assets/figma";

export function FairPlay() {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
        <div className="rounded-[16px] border border-white/10 bg-black/15 p-8 shadow-[0px_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <img alt="" src={imgFairplayMark} className="h-9 w-9" />
            <div className="font-['Epilogue',sans-serif] text-[22px] font-extrabold">
              FairPlay™ Engine
            </div>
          </div>
          <div className="mt-6 space-y-5">
            {[
              {
                icon: imgAntiBotIcon,
                t: "Anti-Bot Protection",
                d: "Automated abuse is blocked with layered checks so real participants keep the advantage.",
              },
              {
                icon: imgScalingIcon,
                t: "Fair Entry Scaling",
                d: "Earning more entries is transparent—each task clearly shows its impact before you commit.",
              },
              {
                icon: imgTransparentIcon,
                t: "Transparent Selection",
                d: "Winner selection is designed to be auditable and consistent across giveaways.",
              },
            ].map((x) => (
              <div key={x.t} className="flex gap-4 rounded-[12px] bg-black/10 p-4">
                <img alt="" src={x.icon} className="mt-1 h-6 w-6 shrink-0" />
                <div>
                  <div className="text-[16px] font-extrabold">{x.t}</div>
                  <div className="mt-1 text-[14px] leading-[22px] text-white/80">
                    {x.d}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-['Epilogue',sans-serif] text-[clamp(28px,2.8vw,44px)] font-extrabold leading-[1.05]">
            Designed for Fair Participation
          </h2>
          <p className="mt-4 max-w-[520px] text-[14px] leading-[22px] text-white/80">
            Fairness isn’t a claim—it’s a system. We focus on keeping entries
            human, tasks clear, and outcomes consistent.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {["100% Free", "No Spam", "No purchase necessary", "Global Shipping"].map(
              (t) => (
                <div
                  key={t}
                  className="flex items-center gap-3 rounded-[12px] bg-white/5 px-4 py-3"
                >
                  <img alt="" src={imgTrustCheck} className="h-5 w-5" />
                  <div className="text-[14px] font-bold">{t}</div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

