import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const gamesData = [
  {
    id: 1,
    title: "Chrono Blades",
    description:
      "A stealth action game where survival depends on light and shadow.",
    image: "/rectangle-20.png",
    vector: "/vector-36.svg",
    size: "small",
  },
  {
    id: 2,
    title: "Project Eclipse",
    description:
      "A stealth action game where survival depends on light and shadow.",
    image: "/rectangle-20-2.png",
    vector: "/vector-36-1.svg",
    size: "large",
  },
  {
    id: 3,
    title: "Mystic Skies",
    description:
      "A stealth action game where survival depends on light and shadow.",
    image: "/rectangle-20-1.png",
    vector: "/vector-36.svg",
    size: "small",
  },
];

export const MediaFrameSection = () => {
  return (
    <section className="relative w-full bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] py-[200px]">
      <img
        className="absolute w-full top-0 left-0 h-[118px] object-cover"
        alt="Decorative gradient"
        src="/-group--1.png"
      />

      <div className="flex justify-center mb-[92px]">
        <h2 className="bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-[56px] leading-[72.8px] whitespace-nowrap text-center tracking-[0]">
          Upcoming Games
        </h2>
      </div>

      <div className="flex justify-center items-end gap-[35.7px] px-[175px]">
        {gamesData.map((game) => (
          <Card
            key={game.id}
            className={`relative overflow-hidden bg-transparent border-0 ${
              game.size === "large"
                ? "w-[427.42px] h-[558.04px]"
                : "w-[295.38px] h-[385.66px]"
            }`}
          >
            <CardContent className="p-0 relative w-full h-full">
              <img
                className={`absolute top-0 right-px ${
                  game.size === "large"
                    ? "w-[104px] h-[558px]"
                    : "w-[73px] h-[386px]"
                }`}
                alt="Decorative vector"
                src={game.vector}
              />

              <img
                className={`absolute left-0 object-cover ${
                  game.size === "large"
                    ? "w-[calc(100%_-_5px)] top-0.5 h-[556px]"
                    : "w-[calc(100%_-_4px)] top-px h-96"
                }`}
                alt={game.title}
                src={game.image}
              />

              <div
                className={`absolute left-0 bottom-0 flex flex-col items-start justify-end ${
                  game.size === "large"
                    ? "w-[calc(100%_-_6px)] h-[450px] gap-[28.44px] pt-[88.86px] pb-[28.44px] px-[28.44px] bg-[linear-gradient(3deg,rgba(0,0,0,1)_13%,rgba(0,0,0,1)_46%,rgba(3,8,11,0.57)_70%,rgba(66,101,119,0)_100%)]"
                    : "w-[calc(100%_-_4px)] h-[228px] gap-[19.65px] pt-[61.41px] pb-[19.65px] px-[19.65px] bg-[linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(8,12,15,0.88)_39%,rgba(17,27,31,0.74)_64%,rgba(66,101,119,0)_100%)]"
                }`}
              >
                <div
                  className={`flex flex-col items-start justify-center w-full ${
                    game.size === "large" ? "gap-[14.22px]" : "gap-[9.83px]"
                  }`}
                >
                  <h3
                    className={`w-full [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-[#ffffff] tracking-[0] ${
                      game.size === "large"
                        ? "text-[28.4px] leading-[37.0px]"
                        : "text-[19.7px] leading-[25.5px]"
                    }`}
                  >
                    {game.title}
                  </h3>

                  <p
                    className={`w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#ffffff] tracking-[-0.14px] ${
                      game.size === "large"
                        ? "text-[14.2px] leading-[22.7px]"
                        : "text-[9.8px] leading-[15.7px] opacity-0"
                    }`}
                  >
                    {game.description}
                  </p>
                </div>

                <Button
                  className={`relative overflow-hidden bg-[url(/frame-9-${
                    game.size === "large" ? "4" : "2"
                  }.svg)] bg-[100%_100%] bg-no-repeat border-0 hover:opacity-90 ${
                    game.size === "large"
                      ? "w-[214.15px] h-[53.32px]"
                      : "w-[148px] h-[36.85px]"
                  }`}
                >
                  <span
                    className={`[font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-[#031400] text-center tracking-[0] whitespace-nowrap ${
                      game.size === "large"
                        ? "text-[17.8px] leading-[16.0px]"
                        : "text-[12.3px] leading-[11.1px]"
                    }`}
                  >
                    GET NOTIFIED
                  </span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
