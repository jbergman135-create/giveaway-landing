"use client";

import {
  imgAirPodsPro2,
  imgAmazonGiftCard,
  imgAppleWatch,
  imgPs5Bundle,
  imgSpotifyPremium,
  imgUberEats,
} from "../../assets/figma";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Steps } from "./Steps";
import { ActiveGiveaways } from "./ActiveGiveaways";
import { FairPlay } from "./FairPlay";
import { HallOfLegends } from "./HallOfLegends";
import { Stats } from "./Stats";
import { CommunityVoices } from "./CommunityVoices";
import { Faq } from "./Faq";
import { Cta } from "./Cta";
import { Footer } from "./Footer";
import type { GiveawayCard } from "./types";

const giveaways: GiveawayCard[] = [
  {
    id: "spotify",
    title: "Win Spotify Premium",
    img: imgSpotifyPremium,
    entries: "12,904",
    time: "3d 12h",
    tasks: "4 Tasks",
  },
  {
    id: "amazon",
    title: "Win Amazon Gift Card",
    img: imgAmazonGiftCard,
    entries: "8,421",
    time: "6d 04h",
    tasks: "3 Tasks",
  },
  {
    id: "airpods",
    title: "Win AirPods Pro 2",
    img: imgAirPodsPro2,
    entries: "15,332",
    time: "9d 01h",
    tasks: "5 Tasks",
  },
  {
    id: "ubereats",
    title: "Win Uber Eats",
    img: imgUberEats,
    entries: "6,932",
    time: "12d 18h",
    tasks: "2 Tasks",
  },
  {
    id: "ps5",
    title: "Win PS5 Bundle",
    img: imgPs5Bundle,
    entries: "22,110",
    time: "16d 09h",
    tasks: "6 Tasks",
  },
  {
    id: "watch",
    title: "Win Apple Watch",
    img: imgAppleWatch,
    entries: "9,044",
    time: "20d 03h",
    tasks: "4 Tasks",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-surface text-text">
      <Header />
      <Hero />
      <Steps />
      <ActiveGiveaways giveaways={giveaways} />
      <FairPlay />
      <HallOfLegends />
      <Stats />
      <CommunityVoices />
      <Faq />
      <Cta />
      <Footer />
    </div>
  );
}

