"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { SolidButton } from "@/components/SolidButton";
import { OutlinedButton } from "@/components/OutlinedButton";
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

export const HeroBannerSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % 5);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative w-full min-h-[100vh] bg-cover bg-center flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8 lg:px-12"
      style={{ backgroundImage: "url('/hero.png')" }}
    >
      {/* Headings */}
      <div className="mb-4 sm:mb-5 md:mb-6 mt-4 sm:mt-6 md:mt-8">
        <div className="overflow-hidden">
          <div data-aos="slide-down"
            data-aos-delay="0">
          <h2

            className="text-white text-[32px] sm:text-[45px] md:text-[55px] lg:text-[65px] xl:text-[75px] text-center leading-[100%] small-caps"
            style={{
              fontFamily: "'Hitmarker Normal', sans-serif",
              fontWeight: 700,
            }}
          >
            One Studio
          </h2>

          <h2

            className="text-[#B6F500] text-[32px] sm:text-[45px] md:text-[55px] lg:text-[65px] xl:text-[75px] text-center leading-[100%] small-caps"
            style={{
              fontFamily: "'Hitmarker Normal', sans-serif",
              fontWeight: 700,
            }}
          >
            ENDLESS GAMES
          </h2>
          </div>
        </div>
        <div className="overflow-hidden mt-1 sm:mt-1.5 md:mt-2">
          <h3
            className="text-white text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl tracking-wide text-center"
            style={{
              fontFamily: "'Hitmarker Normal', sans-serif",
              fontWeight: 400,
            }}
            data-aos="slide-up"
            data-aos-delay="0"
          >
            Infinite worlds to explore
          </h3>
        </div>
      </div>

      {/* Hero paragraph */}
      <div className="overflow-hidden max-w-[90%] sm:max-w-[500px] md:max-w-[550px] lg:max-w-[600px] mb-6 sm:mb-7 md:mb-8 px-2 sm:px-0">
        <p className="font-normal text-white text-xs sm:text-sm md:text-base lg:text-[16px] leading-5 sm:leading-6 md:leading-6"
          style={{
            fontFamily: "'Manrope', sans-serif",
          }}
          data-aos="slide-up"
          data-aos-delay="0">
          Enter the ultimate <span className="font-extrabold">gaming studio</span>.
          Every click opens a new world, every challenge is fresh, and every win
          is yours. Endless games. Instant fun. Next-level adventures. Designed
          for gamers who play to win.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6 mb-12 sm:mb-14 md:mb-16 w-full px-4 sm:px-0" data-aos="fade-up"
            data-aos-delay="0">
        {/* START PLAYING */}
        <SolidButton icon="/vector.svg" text="START PLAYING" href="https://play.google.com/store/apps/details?id=com.SwiftNine.ProjectDellingr"/>

        {/* EXPLORE GAMES */}
        <OutlinedButton icon="/icon-1.svg" text="EXPLORE GAMES" />
      </div>

      {/* Stats section */}
      {/* <div className="flex flex-wrap justify-center gap-6 md:gap-24">
        {stats.map((stat, statIndex) => (
          <div key={statIndex} className="flex flex-col items-center ">
            <div className="font-bold text-white text-[28px] sm:text-[40px] leading-[36px] sm:leading-[52px] text-center"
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

            <div className="font-normal text-white text-sm sm:text-xl text-center"
             style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 400,
          }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div> */}

      {/* Floating image */}
      <Image
        src="/group-66.png"
        alt="Group"
        width={41}
        height={42}
        className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 w-[28px] h-[28px] sm:w-[35px] sm:h-[35px] md:w-[41px] md:h-[42px]"
      />
    </section>
  );
};
