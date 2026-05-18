"use client";

import type { GiveawayCard } from "./types";
import { imgSvgEntries, imgSvgTasks, imgSvgTime } from "../../assets/figma";

function Meta({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-[12px] font-semibold text-[#4b5a55]">
      <img alt="" src={icon} className="h-4 w-4" />
      <span>{label}</span>
    </div>
  );
}

export function ActiveGiveaways({ giveaways }: { giveaways: GiveawayCard[] }) {
  return (
    <section id="giveaways" className="bg-surface-2">
      <div className="mx-auto max-w-[1120px] px-5 py-14 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-['Epilogue',sans-serif] text-[clamp(26px,2.6vw,40px)] font-extrabold text-primary-2">
              Active Giveaways
            </h2>
            <p className="mt-2 text-[14px] leading-[22px] text-muted">
              Enter now—every task increases your chance to win.
            </p>
          </div>
          <button className="btn-modern hidden rounded-[12px] border border-primary/15 bg-white px-5 py-2 text-[14px] font-extrabold text-primary md:block">
            View All
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {giveaways.map((g) => (
            <div
              key={g.id}
              className="card-pop overflow-hidden rounded-[12px] bg-white shadow-[0px_4px_32px_0px_rgba(0,53,39,0.06)]"
            >
              <div className="card-img-zoom relative h-[224px] bg-[#e6e9e7]">
                <img alt="" src={g.img} className="h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <div className="text-[18px] font-extrabold text-[#191c1b]">
                  {g.title}
                </div>
                <div className="mt-4 flex flex-wrap gap-4">
                  <Meta icon={imgSvgEntries} label={`${g.entries} Entries`} />
                  <Meta icon={imgSvgTime} label={g.time} />
                  <Meta icon={imgSvgTasks} label={g.tasks} />
                </div>
                <button className="btn-modern mt-5 w-full rounded-[12px] bg-primary py-3 text-[14px] font-extrabold text-white">
                  Enter Giveaway
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

