import React from "react";

import { Header } from "./sections/Header/Header";
import { HeroBannerSection } from "./sections/HeroBannerSection/HeroBannerSection";
import { FeaturedComponentsSection } from "./sections/FeaturedComponentsSection/FeaturedComponentsSection";
import { MediaFrameSection } from "./sections/MediaFrameSection/MediaFrameSection";
import { WireframeDisplaySection } from "./sections/WireframeDisplaySection/WireframeDisplaySection";
import { DesktopFeaturesSection } from "./sections/DesktopFeaturesSection/DesktopFeaturesSection";
import { AssetShowcaseSection } from "./sections/AssetShowcaseSection/AssetShowcaseSection";
import { WireframeContainerSection } from "./sections/WireframeContainerSection/WireframeContainerSection";
import { BlogSection } from "./sections/BlogSection/BlogSection";
import { ContentWrapperSection } from "./sections/ContentWrapperSection/ContentWrapperSection";
import { DesktopLayoutSection } from "./sections/DesktopLayoutSection/DesktopLayoutSection";

export const Desing = (): JSX.Element => {
  return (
    <div className="bg-neutral-900 w-full min-w-[1440px] flex flex-col">
     
      <HeroBannerSection />

      <FeaturedComponentsSection />

      <section className="relative w-full bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] flex flex-col items-center py-[200px] pb-[200px]">
        <img
          className="absolute w-full top-0 left-0 h-[118px]"
          alt="Group"
          src="/-group-.png"
        />

        <div className="w-[1040px] flex flex-col items-center gap-[50px] relative z-10">
          <h2 className="w-full h-[42px] bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-[56px] text-center tracking-[0] leading-[72.8px]">
            Featured Game
          </h2>

          <div className="w-full h-[624px] flex bg-[#ffffff] border border-solid border-transparent [border-image:linear-gradient(0deg,rgba(255,255,255,0.3)_0%,rgba(153,153,153,0)_100%)_1]">
            <img
              className="flex-1 w-full"
              alt="Freepik i want my"
              src="/freepik--i-want-my-character-img1-img2-img3-img4-img5-img6---209.png"
            />
          </div>
        </div>
      </section>

      <div className="w-full h-[142px] bg-[linear-gradient(180deg,rgba(1,1,1,1)_0%,rgba(1,1,1,1)_52%,rgba(13,13,13,1)_100%)]" />

      <MediaFrameSection />

      <WireframeDisplaySection />

      <div className="w-full h-[221px] bg-[linear-gradient(180deg,rgba(1,1,1,1)_0%,rgba(1,1,1,1)_52%,rgba(12,12,12,1)_100%)]" />

      <DesktopFeaturesSection />

      <div className="w-full h-[214px] bg-[linear-gradient(180deg,rgba(2,2,2,1)_0%,rgba(1,1,1,1)_52%,rgba(12,12,12,1)_100%)]" />

      <AssetShowcaseSection />

      <div className="w-full h-[156px] bg-[linear-gradient(180deg,rgba(1,1,1,1)_0%,rgba(1,1,1,1)_52%,rgba(12,12,12,1)_100%)]" />

      <WireframeContainerSection />

      <BlogSection />

      <ContentWrapperSection />

      <div className="w-full h-[156px] bg-[linear-gradient(180deg,rgba(1,1,1,1)_0%,rgba(1,1,1,1)_52%,rgba(13,13,13,1)_100%)]" />

      <DesktopLayoutSection />
    </div>
  );
};
