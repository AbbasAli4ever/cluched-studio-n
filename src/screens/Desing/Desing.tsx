import React from "react";

import { Header } from "./sections/Header/Header";
import { HeroBannerSection } from "./sections/HeroBannerSection/HeroBannerSection";
import { FeaturedComponentsSection } from "./sections/FeaturedComponentsSection/FeaturedComponentsSection";
import { FeaturedGameSection } from "./sections/FeaturedGameSection/FeaturedGameSection";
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
    <div className="bg-neutral-900 w-screen min-h-screen flex flex-col">
      <HeroBannerSection />

      <FeaturedComponentsSection />

      <FeaturedGameSection />

      <div className="w-full h-[142px] bg-[linear-gradient(180deg,rgba(1,1,1,1)_0%,rgba(1,1,1,1)_52%,rgba(13,13,13,1)_100%)]" />

      <MediaFrameSection />

      <WireframeDisplaySection />

      <div className="w-full h-[221px] bg-[linear-gradient(180deg,rgba(1,1,1,1)_0%,rgba(1,1,1,1)_52%,rgba(12,12,12,1)_100%)]" />

      <DesktopFeaturesSection />

      <div className="w-full h-[214px] bg-[linear-gradient(180deg,rgba(2,2,2,1)_0%,rgba(1,1,1,1)_52%,rgba(12,12,12,1)_100%)]" />

      <AssetShowcaseSection />



      <WireframeContainerSection />

      <BlogSection />

      <ContentWrapperSection />

    
      <DesktopLayoutSection />
    </div>
  );
};
