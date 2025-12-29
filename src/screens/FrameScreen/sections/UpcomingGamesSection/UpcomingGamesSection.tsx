import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const gameCards = [
  {
    image: "/multihop/rectangle-7-2.png",
    title: null,
    description: null,
  },
  {
    image: "/multihop/rectangle-7-3.png",
    title: "Flappy Runner",
    description:
      "Ancient ruins with decaying buildings, echoes of past failures, and trap",
  },
  {
    image: "/multihop/rectangle-7-4.png",
    title: null,
    description: null,
  },
];

export const UpcomingGamesSection = (): JSX.Element => {
  return (
    <section className="w-full px-[100px] py-[200px] relative bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[50px] left-3 w-[587px] h-[587px] rounded-[293.5px] blur-[277.5px] opacity-10" />
        <div className="absolute top-[605px] left-[998px] w-[587px] h-[587px] bg-x-590177 rounded-[293.5px] blur-[277.5px] opacity-10" />
        <div className="absolute top-[46px] left-[71px] w-[270px] h-[270px] bg-[#d9d9d9] rounded-[135px] blur-[277.5px]" />
        <div className="absolute top-[754px] left-[1196px] w-[291px] h-[304px] bg-x-590177 rounded-[145.5px/152px] blur-[277.5px]" />
      </div>

      <div className="flex items-start gap-8 relative">
        <div className="flex-1">
          <img
            className="w-full h-auto object-cover"
            alt="Rectangle"
            src="/multihop/rectangle-7-1.png"
          />
        </div>

        <div className="flex flex-col items-start gap-5 flex-1">
          <h2 className="self-stretch [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-[76px] tracking-[0] leading-[86px]">
            Explore Endless Realms
          </h2>

          <p className="self-stretch bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-2xl tracking-[-1.12px] leading-9">
            Each world is an examination of reflexes, bravery, and skill.
          </p>

          <div className="inline-flex items-center gap-4">
            <Button
              variant="outline"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-[7px] rounded-lg border border-solid border-white bg-white hover:bg-white/90"
            >
              <img
                className="w-8 h-8"
                alt="Ic outline apple"
                src="/multihop/ic-outline-apple.svg"
              />
              <div className="inline-flex flex-col items-start">
                <span className="opacity-70 [font-family:'Inter',Helvetica] font-normal text-graysblack text-xs tracking-[0] leading-4">
                  Download on the
                </span>
                <span className="font-semibold text-graysblack text-base tracking-[0] leading-5 [font-family:'Inter',Helvetica]">
                  App Store
                </span>
              </div>
            </Button>

            <Button
              variant="outline"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-[7px] rounded-lg border border-solid border-white bg-transparent hover:bg-white/10"
            >
              <img
                className="w-8 h-8"
                alt="Mage playstore"
                src="/multihop/mage-playstore.svg"
              />
              <div className="inline-flex flex-col items-start">
                <span className="opacity-70 font-normal text-grayswhite text-xs tracking-[0] leading-4 [font-family:'Inter',Helvetica]">
                  Download on the
                </span>
                <span className="font-semibold text-grayswhite text-base tracking-[0] leading-5 [font-family:'Inter',Helvetica]">
                  Google Play
                </span>
              </div>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-[21px] mt-[155px]">
        {gameCards.map((game, index) => (
          <Card
            key={index}
            className="bg-white rounded-[24.64px] overflow-hidden border-0 relative"
          >
            <CardContent className="p-0 relative">
              <img
                className="w-full h-[245px] object-cover"
                alt={game.title || "Game preview"}
                src={game.image}
              />
              {game.title && game.description && (
                <div className="absolute inset-0 flex flex-col items-start justify-end gap-[6.57px] p-[13.14px] bg-[linear-gradient(0deg,rgba(18,19,35,1)_0%,rgba(18,19,35,0)_90%)]">
                  <h3 className="self-stretch [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-[19.7px] tracking-[0] leading-[21.7px]">
                    {game.title}
                  </h3>
                  <p className="self-stretch bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-[9.9px] tracking-[-0.92px] leading-[14.8px]">
                    {game.description}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
