"use client";

import { imgHero } from "../../assets/figma";

export function Hero() {
  return (
    <section className="bg-primary-2 text-white">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-black/15 px-3 py-2 ring-1 ring-white/10">
            <span className="grid h-5 w-5 place-items-center rounded-[6px] bg-white/15 text-[11px] font-extrabold text-white">
              ✓
            </span>
            <span className="text-[11px] font-extrabold tracking-[0.12em] text-white/85">
              12,000+ VERIFIED USERS
            </span>
          </div>
          <h1 className="mt-6 font-['Epilogue',sans-serif] text-[clamp(44px,5.5vw,72px)] font-extrabold leading-[1.02]">
            <span className="text-white">Win Real Prizes by Completing</span>{" "}
            <span className="text-accent">Simple Actions</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-[14px] leading-[22px] text-white/75">
            The world's most transparent digital estate for luxury rewards. Join
            thousands of winners securing high-end electronics and gift cards
            daily.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="btn-modern rounded-[12px] bg-accent px-6 py-3 text-[14px] font-extrabold text-[#241a00]">
              Explore Giveaways
            </button>
            <button className="btn-modern rounded-[12px] border border-white/25 bg-white/5 px-6 py-3 text-[14px] font-extrabold text-white">
              How It Works
            </button>
          </div>
        </div>

        <div className="relative h-[360px] w-full md:h-[520px] hero-art">
          <img
            alt=""
            src={imgHero}
            className="absolute inset-0 h-full w-full object-contain float-slow"
          />
        </div>
      </div>
    </section>
  );
}

