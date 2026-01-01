import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { AppleIconWrapper, DownloadButton, PlayStoreIconWrapper } from "../HeroSection/DownloadButton";

const gameCards = [
  {
    video: "/multihop/video2.mp4",
    title: null,
    description: null,
  },
  {
    video: "/multihop/video1.mp4",
    title: "Flappy Runner",
    description:
      "Ancient ruins with decaying buildings, echoes of past failures, and trap",
  },
  {
    video: "/multihop/video4.mp4",
    title: null,
    description: null,
  },
];

export const UpcomingGamesSection = (): JSX.Element => {
  return (
    <section className="w-full px-4 sm:px-6 md:px-12 lg:px-16 xl:px-[100px] py-12 sm:py-16 md:py-24 lg:py-32 xl:py-[200px] relative bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[25px] sm:top-[40px] xl:top-[50px] left-2 sm:left-3 w-[293px] h-[293px] sm:w-[440px] sm:h-[440px] xl:w-[587px] xl:h-[587px] rounded-[293.5px] blur-[277.5px] opacity-10" />
        <div className="hidden xl:block absolute top-[605px] left-[998px] w-[587px] h-[587px] bg-x-590177 rounded-[293.5px] blur-[277.5px] opacity-10" />
        <div className="absolute top-[20px] sm:top-[30px] xl:top-[46px] left-[30px] sm:left-[50px] xl:left-[71px] w-[135px] h-[135px] sm:w-[200px] sm:h-[200px] xl:w-[270px] xl:h-[270px] bg-[#d9d9d9] rounded-[135px] blur-[277.5px]" />
        <div className="hidden xl:block absolute top-[754px] left-[1196px] w-[291px] h-[304px] bg-x-590177 rounded-[145.5px/152px] blur-[277.5px]" />
      </div>

      <div className="flex flex-col-reverse xl:flex-row items-start gap-6 sm:gap-8 relative">
        <div className="flex-1 w-full">
          <video
            className="w-full h-auto object-cover rounded-3xl"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/multihop/video3.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="flex flex-col items-start gap-4 sm:gap-5 flex-1 w-full">
          <h2 className="self-stretch [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-[42px] sm:text-[40px] md:text-[52px] lg:text-[64px] xl:text-[76px] tracking-[0] leading-[1.13]"
           style={{
            fontFamily: "'Hitmarker Condensed Bold', sans-serif",
            fontWeight: 700,
          }}>
            Explore Endless Realms
          </h2>

          <p className="self-stretch bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-base sm:text-lg md:text-xl lg:text-2xl tracking-[-1.12px] leading-[1.5]">
            Each world is an examination of reflexes, bravery, and skill.
          </p>

          <div className="inline-flex flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
           <DownloadButton
                         platform="App Store"
                         icon={<AppleIconWrapper />}
                         variant="default"
                       />
                       <DownloadButton
                         platform="Google Play"
                         icon={<PlayStoreIconWrapper />}
                         variant="outline"
                       />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 xl:gap-[21px] mt-6 sm:mt-8 xl:mt-[35px]">
        {gameCards.map((game, index) => (
          <Card
            key={index}
            className="bg-white rounded-[24.64px] overflow-hidden border-0 relative"
          >
            <CardContent className="p-0 relative">
              <video
                className="w-full h-[180px] sm:h-[220px] xl:h-[245px] object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src={game.video} type="video/mp4" />
              </video>
              {game.title && game.description && (
                <div className="absolute inset-0 flex flex-col items-start justify-end gap-[6.57px] p-[10px] sm:p-[13.14px] bg-[linear-gradient(0deg,rgba(18,19,35,1)_0%,rgba(18,19,35,0)_90%)]">
                  <h3 className="self-stretch [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-[16px] sm:text-[19.7px] tracking-[0] leading-[1.1]">
                    {game.title}
                  </h3>
                  <p className="self-stretch bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-transparent text-[8px] sm:text-[9.9px] tracking-[-0.92px] leading-[1.5]">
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
