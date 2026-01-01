import React from "react";
import { BorderedCard } from "./BorderedCard";

const features = [
  {
    id: "endless-worlds",
    icon: "/multihop/freepik--like-img1-i-need-minimal-symbolic-game-icon-repres--646.png",
    title: "Endless\nWorlds",
    divider: "/multihop/group-2.png",
    description:
      "Discover endless realms, from ancient civilizations to futuristic megacities",
    borderImage: "/multihop/subtract-6.svg",
    backgroundImage: "/multihop/subtract-3.png",
  },
  {
    id: "evolving-storylines",
    icon: "/multihop/freepik--like-img1-i-need-minimal-symbolic-game-icon-repres--646-1.png",
    title: "Evolving\nStorylines",
    divider: "/multihop/group-2-1.png",
    description:
      "Your choices echo across timelines, reshaping the game as you play",
    borderImage: "/multihop/subtract-9.svg",
    backgroundImage: "/multihop/subtract-3.png",
  },
  {
    id: "secrets-to-discover",
    icon: "/multihop/freepik--like-img1-i-need-minimal-symbolic-game-icon-repres--646-2.png",
    title: "Secrets\nto Discover",
    divider: "/multihop/group-2-2.png",
    description:
      "Collect fragments of memory to unlock the story of the multiverse",
    borderImage: "/multihop/subtract-4.svg",
    backgroundImage: "/multihop/subtract-3.png",
  },
  {
    id: "stunning-visuals",
    icon: "/multihop/freepik--like-img1-i-need-minimal-symbolic-game-icon-repres--646-3.png",
    title: "Stunning\nVisuals",
    divider: "/multihop/group-2-3.png",
    description: "Each environment is designed to capture, dazzle, and immerse",
    borderImage: "/multihop/subtract-10.svg",
    backgroundImage: "/multihop/subtract-3.png",
  },
];

export const KeyFeaturesSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-black py-12 sm:py-16 md:py-24 lg:py-32 xl:py-[200px] px-4 overflow-hidden">
      <div className="absolute top-[20px] sm:top-[30px] xl:top-[46px] left-[30px] sm:left-[50px] xl:left-[71px] w-[135px] h-[135px] sm:w-[200px] sm:h-[200px] xl:w-[270px] xl:h-[270px] bg-[#d9d9d9] rounded-[135px] blur-[277.5px]" />

      <div className="absolute bottom-0 right-0 w-[145px] h-[152px] sm:w-[220px] sm:h-[228px] xl:w-[291px] xl:h-[304px] bg-x-590177 rounded-[145.5px/152px] blur-[277.5px]" />

      <div className="relative max-w-[1440px] mx-auto">
        <div className="flex flex-col items-center gap-3 sm:gap-4 mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-[72px]">
          <h2 className="[font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-[42px] sm:text-[40px] md:text-[52px] lg:text-[64px] xl:text-[76px] text-center tracking-[0] leading-[1.1]"
          style={{
            fontFamily: "'Hitmarker Condensed Bold', sans-serif",
            fontWeight: 700,
          }}>
            Key Features
          </h2>

          <p className="max-w-[300px] sm:max-w-[350px] xl:max-w-[378px] px-4 bg-[linear-gradient(180deg,rgba(255,176,56,1)_0%,rgba(233,224,169,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-sm sm:text-base text-center tracking-[-1.12px] leading-[1.2]">
            Every run reveals a story. Every world brings challenges. Every
            shadow poses a threat.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-1 max-w-[1140px] mx-auto">
          {features.map((feature, index) => (
            <BorderedCard
              key={feature.id}
              id={feature.id}
              icon={feature.icon}
              title={feature.title}
              divider={feature.divider}
              description={feature.description}
              backgroundImage={feature.backgroundImage}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
