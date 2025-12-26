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


      <MediaFrameSection />

      <WireframeDisplaySection />


      <DesktopFeaturesSection />


      <AssetShowcaseSection />



      <WireframeContainerSection />

      <BlogSection />

      <ContentWrapperSection />

    
      <DesktopLayoutSection />
    </div>
  );
};
