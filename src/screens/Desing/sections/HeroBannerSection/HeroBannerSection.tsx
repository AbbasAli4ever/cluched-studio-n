"use client";

import React from "react";
import Image from "next/image";

const counterDigits1 = ["1", "2", "3", "4", "5"];
const counterDigits2 = ["0", "1", "2", "3", "4", "5", "6", "7"];

const stats = [
  {
    digits: [{ values: counterDigits1 }, { values: counterDigits2 }],
    suffix: "+",
    label: "Games",
  },
  {
    digits: [
      { values: counterDigits1 },
      { values: counterDigits2 },
      { values: counterDigits2 },
    ],
    suffix: "K",
    label: "Downloads",
  },
  {
    digits: [{ values: counterDigits1 }, { values: counterDigits2 }],
    suffix: "+",
    label: "Upcoming Games",
  },
];

export const HeroBannerSection = () => {
  return (
    <section
      className="relative w-full min-h-screen bg-cover bg-center flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-12"
      style={{ backgroundImage: "url('/hero.png')" }}
    >
      {/* Headings */}
      <div className="mb-6">
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-tight">
          One Studio
        </h2>
        <h2 className="text-[#B6F500] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-tight">
          Endless Games
        </h2>
        <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-light mt-2 tracking-wide">
          Infinite worlds to explore
        </h3>
      </div>

      {/* Hero paragraph */}
      <p className="font-sans font-normal text-white text-sm sm:text-base md:text-lg lg:text-xl max-w-[600px] mb-8 leading-6 sm:leading-7 md:leading-8">
        Enter the ultimate <span className="font-bold">gaming studio</span>. Every
        click opens a new world, every challenge is fresh, and every win is yours.
        Endless games. Instant fun. Next-level adventures. Designed for gamers who
        play to win.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16">
        {/* START PLAYING */}
        <div className="relative w-56 sm:w-64 h-[60px] sm:h-[73px]">
          <Image
            src="/frame-9-1.svg"
            alt="Frame"
            width={256}
            height={72}
            className="absolute top-0 left-0 w-full h-full"
          />
          <div className="flex items-center justify-center gap-1 absolute inset-0">
            <div className="relative w-[25px] h-6 sm:w-[30px] sm:h-7">
              <Image
                src="/vector.svg"
                alt="PlayIcon"
                width={20}
                height={20}
                className="absolute w-[66.67%] h-[75%] top-[8.93%] left-[17.49%]"
              />
            </div>
            <span className="font-[Hitmarker_Condensed-Regular] font-normal text-base sm:text-xl text-transparent bg-clip-text bg-gradient-to-b from-black to-[#0E0E0E]">
              START PLAYING
            </span>
          </div>
        </div>

        {/* EXPLORE GAMES */}
        <div className="relative w-56 sm:w-64 h-[55px] sm:h-[68px]">
          <Image
            src="/rectangle-5.svg"
            alt="Rectangle"
            width={256}
            height={60}
            className="absolute top-0 left-0 w-full h-full"
          />
          <div className="flex items-center justify-center gap-2 absolute inset-0">
            <Image src="/icon-1.svg" alt="Icon" width={28} height={28} />
            <span className="font-[Hitmarker_Condensed-Regular] font-normal text-[#b6f500] text-base sm:text-xl whitespace-nowrap">
              EXPLORE GAMES
            </span>
          </div>
          <Image
            src="/vector-43.svg"
            alt="Vector"
            width={99}
            height={64}
            className="absolute top-0 -left-1"
          />
          <Image
            src="/vector-44.svg"
            alt="Vector"
            width={100}
            height={60}
            className="absolute -right-0.5 bottom-0"
          />
        </div>
      </div>

      {/* Stats section */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-12">
        {stats.map((stat, statIndex) => (
          <div
            key={statIndex}
            className="flex flex-col items-center gap-2 p-4 w-[150px] sm:w-[200px] md:w-[230px]"
          >
            <div className="flex items-center justify-center gap-1">
              {stat.digits.map((digit, digitIndex) => (
                <div
                  key={digitIndex}
                  className="relative w-[25px] sm:w-[33px] h-[25px] sm:h-[30px] overflow-hidden"
                >
                  <div className="flex flex-col gap-2 sm:gap-5">
                    {digit.values.map((value, valueIndex) => (
                      <div
                        key={valueIndex}
                        className="font-[Hitmarker_Normal-Bold] font-bold text-white text-[28px] sm:text-[40px] leading-[36px] sm:leading-[52px] text-center"
                      >
                        {value}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="font-[Hitmarker_Normal-Bold] font-bold text-white text-[28px] sm:text-[40px] leading-[36px] sm:leading-[52px] text-center">
                {stat.suffix}
              </div>
            </div>
            <div className="font-[Hitmarker_Normal-Regular] font-normal text-white text-sm sm:text-xl text-center">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Floating image */}
      <Image
        src="/group-66.png"
        alt="Group"
        width={41}
        height={42}
        className="absolute top-[70%] left-1/2 -translate-x-1/2 sm:top-[796px]"
      />

     
    </section>
  );
};
