import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const gameCards = [
  {
    id: 1,
    title: "FlappyChrono BladesRunner",
    description: "Take a fast-paced, rogue-like journey through time.",
    subtractImage: "/multihop/subtract-7.svg",
    frameImage: "/multihop/frame-2147224652.svg",
    size: "small",
    titleSize: "text-base",
    titleLeading: "leading-[17.6px]",
    descriptionSize: "text-xs",
    descriptionLeading: "leading-[18px]",
  },
  {
    id: 2,
    title: "Project Eclipse",
    description:
      "Ancient ruins A stealth action game where survival depends on light and shadow. decaying buildings, echoes of past failures, and trap",
    subtractImage: "/multihop/subtract-8.svg",
    frameImage: "/multihop/frame-2147224652-1.svg",
    size: "large",
    titleSize: "text-[33.7px]",
    titleLeading: "leading-[37.1px]",
    descriptionSize: "text-base",
    descriptionLeading: "leading-6",
  },
  {
    id: 3,
    title: "Mystic Skies",
    description:
      "Discover hidden worlds, fight terrifying creatures, and explore floating islands.",
    subtractImage: "/multihop/subtract-5.svg",
    frameImage: "/multihop/frame-2147224652-2.svg",
    size: "small",
    titleSize: "text-base",
    titleLeading: "leading-[17.6px]",
    descriptionSize: "text-xs",
    descriptionLeading: "leading-[18px]",
  },
];

export const CallToActionSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[linear-gradient(0deg,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.8)_100%),linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)] py-[200px] px-4">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="mb-[136px] [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-white text-[76px] text-center tracking-[0] leading-[86px]">
          Upcoming Games
        </h2>

        <div className="flex items-end justify-center gap-[28px]">
          <Card className="relative w-[286px] h-[265px] bg-transparent border-0 overflow-hidden">
            <img
              className="absolute -top-0.5 left-1 w-[284px] h-[269px]"
              alt="Subtract"
              src={gameCards[0].subtractImage}
            />
            <img
              className="absolute w-[calc(100%_-_18px)] h-[calc(100%_-_18px)] top-[9px] left-[9px]"
              alt="Frame"
              src={gameCards[0].frameImage}
            />
            <CardContent className="flex flex-col w-[calc(100%_-_50px)] items-start justify-end gap-2 absolute left-[25px] bottom-[25px] p-0">
              <h3 className="relative self-stretch mt-[-1.41px] [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-base tracking-[0] leading-[17.6px]">
                {gameCards[0].title}
              </h3>
              <p className="relative self-stretch bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-xs tracking-[1.00px] leading-[18px]">
                {gameCards[0].description}
              </p>
            </CardContent>
          </Card>

          <Card className="relative w-[812px] h-[488px] bg-transparent border-0 overflow-hidden">
            <img
              className="absolute -top-0.5 -left-0.5 w-[816px] h-[492px]"
              alt="Subtract"
              src={gameCards[1].subtractImage}
            />
            <img
              className="absolute w-[calc(100%_-_18px)] h-[calc(100%_-_18px)] top-[9px] left-[9px]"
              alt="Frame"
              src={gameCards[1].frameImage}
            />
            <CardContent className="w-[calc(100%_-_50px)] gap-[11.25px] left-[25px] bottom-[25px] flex flex-col items-start justify-end absolute p-0">
              <h3 className="relative self-stretch mt-[-1.41px] [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-[33.7px] tracking-[0] leading-[37.1px]">
                {gameCards[1].title}
              </h3>
              <p className="relative self-stretch bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-base tracking-[1.00px] leading-6">
                {gameCards[1].description}
              </p>
            </CardContent>
          </Card>

          <Card className="relative w-[286px] h-[265px] bg-transparent border-0 overflow-hidden">
            <img
              className="absolute -top-0.5 -left-0.5 w-[284px] h-[269px]"
              alt="Subtract"
              src={gameCards[2].subtractImage}
            />
            <img
              className="absolute w-[calc(100%_-_18px)] h-[calc(100%_-_18px)] top-[9px] left-[9px]"
              alt="Frame"
              src={gameCards[2].frameImage}
            />
            <CardContent className="flex flex-col w-[calc(100%_-_50px)] items-start justify-end gap-2 absolute left-[25px] bottom-[25px] p-0">
              <h3 className="relative self-stretch mt-[-1.41px] [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-base tracking-[0] leading-[17.6px]">
                {gameCards[2].title}
              </h3>
              <p className="relative self-stretch bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-xs tracking-[1.00px] leading-[18px]">
                {gameCards[2].description}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
