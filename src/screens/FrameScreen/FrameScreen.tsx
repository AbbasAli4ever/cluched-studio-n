"use client";

import React from "react";
import { CallToActionSection } from "./sections/CallToActionSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { KeyFeaturesSection } from "./sections/KeyFeaturesSection";
import { MainContentSection } from "./sections/MainContentSection";
import { UpcomingGamesSection } from "./sections/UpcomingGamesSection";

export const FrameScreen = (): JSX.Element => {
  return (
    <div className="w-full flex flex-col bg-black">
      <HeroSection />
      <MainContentSection />
      <KeyFeaturesSection />
        <UpcomingGamesSection />
      <CallToActionSection />
      <FooterSection />
    </div>
  );
};
