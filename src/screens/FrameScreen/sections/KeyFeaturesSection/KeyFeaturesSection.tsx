import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const features = [
  {
    icon: "/multihop/freepik--like-img1-i-need-minimal-symbolic-game-icon-repres--646.png",
    title: "Endless\nWorlds",
    divider: "/multihop/group-2.png",
    description:
      "Discover endless realms, from ancient civilizations to futuristic megacities",
    borderImage: "/multihop/subtract-6.svg",
    backgroundImage: "/multihop/subtract-3.png",
  },
  {
    icon: "/multihop/freepik--like-img1-i-need-minimal-symbolic-game-icon-repres--646-1.png",
    title: "Evolving\nStorylines",
    divider: "/multihop/group-2-1.png",
    description:
      "Your choices echo across timelines, reshaping the game as you play",
    borderImage: "/multihop/subtract-9.svg",
    backgroundImage: "/multihop/subtract-3.png",
  },
  {
    icon: "/multihop/freepik--like-img1-i-need-minimal-symbolic-game-icon-repres--646-2.png",
    title: "Secrets\nto Discover",
    divider: "/multihop/group-2-2.png",
    description:
      "Collect fragments of memory to unlock the story of the multiverse",
    borderImage: "/multihop/subtract-4.svg",
    backgroundImage: "/multihop/subtract-3.png",
  },
  {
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
    <section className="relative w-full bg-black py-[200px] px-4 overflow-hidden">
      <div className="absolute top-[46px] left-[71px] w-[270px] h-[270px] bg-[#d9d9d9] rounded-[135px] blur-[277.5px]" />

      <div className="absolute bottom-0 right-0 w-[291px] h-[304px] bg-x-590177 rounded-[145.5px/152px] blur-[277.5px]" />

      <div className="relative max-w-[1440px] mx-auto">
        <div className="flex flex-col items-center gap-4 mb-[72px]">
          <h2 className="[font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-[76px] text-center tracking-[0] leading-[83.6px]">
            Key Features
          </h2>

          <p className="max-w-[378px] bg-[linear-gradient(180deg,rgba(255,176,56,1)_0%,rgba(233,224,169,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-base text-center tracking-[-1.12px] leading-[19.2px]">
            Every run reveals a story. Every world brings challenges. Every
            shadow poses a threat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 max-w-[1140px] mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="relative w-full h-[451px] border-0 bg-transparent"
            >
              <img
                className="absolute -top-0.5 -left-0.5 w-[calc(100%+4px)] h-[calc(100%+4px)]"
                alt="Border decoration"
                src={feature.borderImage}
              />

              <img
                className="absolute top-[calc(50%-218px)] left-[calc(50%-135px)] w-[270px] h-[435px] object-cover"
                alt="Background texture"
                src={feature.backgroundImage}
              />

              <CardContent className="flex flex-col items-center gap-6 absolute top-[calc(50%-156px)] left-8 right-8">
                <div
                  className="relative w-[100px] h-[100px] bg-[100%_100%]"
                  style={{ backgroundImage: `url(${feature.icon})` }}
                />

                <h3 className="relative w-fit opacity-[0.58] [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-black text-[32px] text-center tracking-[0] leading-8 whitespace-pre-line">
                  {feature.title}
                </h3>

                <img
                  className="relative w-12 h-[14.13px]"
                  alt="Divider"
                  src={feature.divider}
                />

                <p className="relative bg-[linear-gradient(180deg,rgba(0,0,0,1)_0%,rgba(72,55,0,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] opacity-50 [font-family:'Inter',Helvetica] font-medium text-base text-center tracking-[0] leading-[20.8px]">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
