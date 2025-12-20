import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const statsData = [
  {
    firstDigits: ["1", "2", "3", "4", "5"],
    secondDigits: ["0", "1", "2", "3", "4", "5", "6", "7"],
    thirdDigits: null,
    suffix: "+",
    label: "Games",
  },
  {
    firstDigits: ["1", "2", "3", "4", "5"],
    secondDigits: ["0", "1", "2", "3", "4", "5", "6", "7"],
    thirdDigits: ["0", "1", "2", "3", "4", "5", "6", "7"],
    suffix: "K",
    label: "Downloads",
  },
  {
    firstDigits: ["1", "2", "3", "4", "5"],
    secondDigits: ["0", "1", "2", "3", "4", "5", "6", "7"],
    thirdDigits: null,
    suffix: "+",
    label: "Upcoming Games",
  },
];

export const FeaturedComponentsSection = () => {
  return (
    <section className="relative w-full h-[873px] overflow-hidden bg-[linear-gradient(180deg,rgba(0,0,0,0)_5%,rgba(0,0,0,0.81)_59%,rgba(0,0,0,0.95)_85%)">
      <div className="absolute top-[342px] -left-14 -rotate-90 opacity-5 [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-[#ffffff] text-[38px] text-center tracking-[11.02px] leading-[49.4px] whitespace-nowrap">
        OUR MISSION
      </div>

      <div className="absolute top-[165px] left-[199px] w-[1041px] h-[49px] flex">
        <h2 className="w-[1041px] h-[42px] bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-[56px] tracking-[0] leading-[72.8px]">
          About Clutched Studio
        </h2>
      </div>

      <div className="absolute top-[257px] left-[199px] w-[1041px] h-[218px] flex">
        <p className="w-[1041px] h-[218px] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#ffffff] text-xl tracking-[-0.20px] leading-8">
          What started as a simple idea has grown into something extraordinary.
          Through the passion, dedication, and creativity of our skilled team,
          we have created a game studio that everyone can enjoy, regardless of
          age or experience.
          <br />
          <br />
          Experience something you&#39;ve never done before by losing yourself
          in a world of games from various genres. This is not merely a
          collection of games. Here, creativity and imagination come together to
          create something entirely unique with each click.
        </p>
      </div>

      <a
        href="#"
        className="gap-1 absolute top-[525px] left-[199px] inline-flex items-center"
      >
        <span className="relative w-fit [font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[18px] underline whitespace-nowrap">
          LEARN MORE
        </span>

        <div className="relative w-[30px] h-7">
          <img
            className="absolute top-[calc(50.00%_-_7px)] left-[calc(50.00%_-_5px)] w-2.5 h-4"
            alt="Vector"
            src="/vector-34-2.svg"
          />
        </div>
      </a>

      <Card className="w-[1041px] absolute top-[603px] left-[199px] bg-[#ffffff1a] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
        <CardContent className="flex items-center justify-between px-[200px] py-5">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="inline-flex flex-col items-center justify-center gap-5"
            >
              <div className="flex items-center justify-center">
                <div className="relative w-[33px] h-[30px] overflow-hidden">
                  <div className="items-start flex flex-col w-[33px] gap-5">
                    {stat.firstDigits.map((digit, digitIndex) => (
                      <div
                        key={digitIndex}
                        className={`relative self-stretch ${digitIndex === 0 ? "mt-[-1.00px]" : ""} [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white text-[40px] text-center tracking-[0] leading-[52px]`}
                      >
                        {digit}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative w-[33px] h-[30px] overflow-hidden">
                  <div className="items-center justify-center flex flex-col w-[33px] gap-5">
                    {stat.secondDigits.map((digit, digitIndex) => (
                      <div
                        key={digitIndex}
                        className={`relative ${digitIndex === stat.secondDigits.length - 1 ? "w-fit whitespace-nowrap" : "self-stretch"} ${digitIndex === 0 ? "mt-[-1.00px]" : ""} [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white text-[40px] leading-[52px] text-center tracking-[0]`}
                      >
                        {digit}
                      </div>
                    ))}
                  </div>
                </div>

                {stat.thirdDigits && (
                  <div className="relative w-[33px] h-[30px] overflow-hidden">
                    <div className="items-center justify-center flex flex-col w-[33px] gap-5">
                      {stat.thirdDigits.map((digit, digitIndex) => (
                        <div
                          key={digitIndex}
                          className={`relative ${digitIndex === stat.thirdDigits.length - 1 ? "w-fit whitespace-nowrap" : "self-stretch"} ${digitIndex === 0 ? "mt-[-1.00px]" : ""} [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white text-[40px] leading-[52px] text-center tracking-[0]`}
                        >
                          {digit}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="relative w-fit mt-[-1.00px] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white text-[40px] leading-[52px] whitespace-nowrap text-center tracking-[0]">
                  {stat.suffix}
                </div>
              </div>

              <div
                className={`relative ${stat.label === "Downloads" || stat.label === "Upcoming Games" ? "w-fit whitespace-nowrap" : "self-stretch"} [font-family:'Hitmarker_Normal-Regular',Helvetica] font-normal text-[#ffffff] text-xl text-center tracking-[0] leading-[26px]`}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
};
