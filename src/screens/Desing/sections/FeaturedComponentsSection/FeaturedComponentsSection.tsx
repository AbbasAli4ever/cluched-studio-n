"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import NumberFlow from "@number-flow/react";
const stats = [
  {
    values: [57, 64, 72, 89, 95],
    suffix: "+",
    label: "Games",
  },
  {
    values: [500, 757, 920, 1200, 1500],
    suffix: "K",
    label: "Downloads",
  },
  {
    values: [12, 18, 24, 31, 45],
    suffix: "+",
    label: "Upcoming Games",
  },
];

export const FeaturedComponentsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
  
    useEffect(() => {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % 5);
      }, 3000); // Change every 3 seconds
  
      return () => clearInterval(interval);
    }, []);
  return (
    <section id="about" className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-x-hidden overflow-y-hidden bg-[url('/component-5.png')] bg-cover bg-center bg-no-repeat before:absolute before:inset-0 before:bg-[linear-gradient(180deg,rgba(0,0,0,0)_5%,rgba(0,0,0,0.81)_59%,rgba(0,0,0,0.95)_85%)] before:pointer-events-none">
      {/* Our Mission Text - Vertical on Left - Hidden on mobile/tablet, visible on xl+ */}
      <div className="hidden xl:block absolute top-1/3 left-0 -translate-x-1/4 -rotate-90 opacity-5 [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-[#ffffff] text-[38px] text-center tracking-[11.02px] leading-[49.4px] whitespace-nowrap z-0"
        style={{
          fontFamily: "'Hitmarker Normal', sans-serif",
          fontWeight: 700,
        }}>
        OUR MISSION
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20 mx-auto max-w-7xl">
        {/* Main Content Container */}
        <div className="flex flex-col items-start w-full max-w-[1041px] gap-6 sm:gap-8 md:gap-10">
          {/* Heading */}
          <div className="flex w-full overflow-hidden">
            <h2 className="bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-[32px] sm:text-[40px] md:text-[48px] xl:text-[56px] leading-[41.6px] sm:leading-[52px] md:leading-[62.4px] xl:leading-[72.8px] tracking-[0]"
              style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}  data-aos="slide-down"
          data-aos-delay="0">
              About Clutched Studio
            </h2>
          </div>

          {/* Description */}
          <div className="overflow-hidden">
          <div className="flex w-full"  data-aos="slide-up"
          data-aos-delay="0">
            <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#ffffff] text-sm sm:text-base md:text-lg xl:text-xl tracking-[-0.20px] leading-6 sm:leading-7 md:leading-7 xl:leading-8">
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
          </div>

          {/* Learn More Link */}
          <a
            href="#"
            className="flex items-center gap-1 overflow-hidden"

          >
            <span className="[font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-white text-base sm:text-lg xl:text-xl text-center tracking-[0] leading-[18px] underline whitespace-nowrap"
            style={{
            fontFamily: "'Hitmarker Condensed', sans-serif",
            fontWeight: 400,
          }}
           data-aos="slide-up"
          data-aos-delay="0">
              LEARN MORE
            </span>

            <div className="flex items-center justify-center w-[24px] sm:w-[28px] xl:w-[30px] h-6 sm:h-6 xl:h-7" data-aos="slide-up"
          data-aos-delay="0">
              <img
                className="w-2 sm:w-2.5 h-3.5 sm:h-4"
                alt="Vector"
                src="/vector-34-2.svg"
              />
            </div>
          </a>

          {/* Stats Card */}
          <Card   data-aos="zoom-in" data-aos-delay="0" className="w-full mt-4 sm:mt-6 md:mt-8 bg-[#ffffff1a] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
            <CardContent className="flex flex-col sm:flex-row items-center justify-between px-4 sm:px-8 md:px-12 lg:px-24 xl:px-[200px] py-6 sm:py-5 gap-6 sm:gap-4">
              {stats.map((stat, statIndex) => (
          <div key={statIndex} className="flex flex-col items-center w-full sm:w-auto">
            <div className="font-bold text-white text-[32px] sm:text-[28px] md:text-[36px] xl:text-[40px] leading-[41.6px] sm:leading-[36px] md:leading-[46.8px] xl:leading-[52px] text-center"
             style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}>
              <NumberFlow
                value={stat.values[currentIndex]}
                format={{ notation: 'standard' }}
                suffix={stat.suffix}
                style={{
                  fontFamily: "'Hitmarker Normal', sans-serif",
                  fontWeight: 700,
                }}
              />
            </div>

            <div className="font-normal text-white text-base sm:text-sm md:text-lg xl:text-xl text-center"
             style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 400,
          }}>
              {stat.label}
            </div>
          </div>
        ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
