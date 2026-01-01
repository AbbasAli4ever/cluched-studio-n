"use client"
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { SolidButton } from "@/components/SolidButton";
import { OutlinedButton } from "@/components/OutlinedButton";

gsap.registerPlugin(ScrollTrigger);

export const FeaturedGameSection: React.FC = () => {
  const stripsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const strips = stripsRef.current.filter(Boolean);
    const totalStrips = strips.length;
    const halfPoint = Math.floor(totalStrips / 2);

    // Set initial positions - left half from left, right half from right
    strips.forEach((strip, index) => {
      if (strip) {
        if (index < halfPoint) {
          // Left side strips - start from left
          gsap.set(strip, { x: -1000, scaleX: 0.3 });
        } else {
          // Right side strips - start from right
          gsap.set(strip, { x: 1000, scaleX: 0.3 });
        }
      }
    });

    // Create the animation with ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "top 30%",
        toggleActions: "restart none restart none",
      },
    });

    // Animate each strip individually with stagger
    strips.forEach((strip, index) => {
      if (strip) {
        const delay = index * 0.05; // Stagger delay for each strip

        tl.to(
          strip,
          {
            x: 0,
            scaleX: 1,
            duration: 1.2,
            ease: "elastic.out(0.2, 0.3)", // Lower elastic effect with reduced amplitude
          },
          delay
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] flex flex-col items-center py-12 sm:py-16 md:py-24 lg:py-32 xl:py-[200px] pb-12 sm:pb-16 md:pb-24 lg:pb-32 xl:pb-[200px]"
    >
      {/* Diagonal stripe pattern overlay */}
      <div className="absolute w-full top-0 left-0 h-[60px] sm:h-[80px] md:h-[100px] lg:h-[120px] xl:h-[138px] overflow-hidden pointer-events-none">
        {/* Vignette effect - darker on sides */}

        {/* Diagonal stripes container */}
        <div className="absolute inset-0 flex gap-4 sm:gap-6 md:gap-10 lg:gap-14 xl:gap-16 items-center justify-center">
          <div
            ref={(el) => (stripsRef.current[0] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[1] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[2] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[3] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[4] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[5] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[6] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[7] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[8] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[9] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[10] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[11] = el)}
            className="w-[25px] sm:w-[35px] md:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
        </div>

        {/* Top fade effect */}
      </div>

      <div className="w-full sm:max-w-[85%] md:max-w-[750px] lg:max-w-[900px] xl:max-w-[1040px] flex flex-col items-center gap-6 sm:gap-8 md:gap-10 xl:gap-[50px] relative z-10 px-4 sm:px-0" >
        <div className="overflow-hidden">
        <h2  className="w-full  bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-[28px] sm:text-[36px] md:text-[44px] lg:text-[50px] xl:text-[56px] text-center tracking-[0] leading-[1.3] xl:leading-[72.8px]"
         style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}
          data-aos="slide-down" data-aos-delay="0">
          Featured Game
        </h2>
        </div>

        <div className="w-full relative h-[500px] sm:h-[400px] md:h-[480px] lg:h-[560px] xl:h-[624px] overflow-hidden border border-solid border-transparent [border-image:linear-gradient(0deg,rgba(255,255,255,0.3)_0%,rgba(153,153,153,0)_100%)_1]" data-aos="zoom-in-up" data-aos-delay="0">
          <img
            className="absolute inset-0 w-full h-full object-cover"
            alt="Freepik i want my"
            src="/freepik__i-want-my-character-img1-img2-img3-img4-img5-img6-__20920 2.svg"
          />

          {/* Bottom content section */}
          <div className="absolute bottom-0 left-0 right-0 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 md:gap-0 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-[69px] pb-6 sm:pb-8 md:pb-10 lg:pb-12 xl:pb-[48px]">
            {/* Left side - Title and Description */}
            <div className="flex flex-col gap-2 md:gap-3 max-w-full md:max-w-[600px]" data-aos="fade-up" data-aos-delay="200">
              <h3 className="font-[Hitmarker_Normal-Bold] text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] xl:text-[34px] leading-[1.3] md:leading-[1.4] xl:leading-[55.2px] text-white"
               style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}

          >
                Multihop
              </h3>
              <p className="font-normal text-xs sm:text-sm md:text-base w-full md:w-auto lg:w-[250px] xl:w-[400px] leading-[1.6] xl:leading-[26px] text-white">
                Run through fractured worlds while a relentless force chases you across realities.
              </p>
            </div>

            {/* Right side - Button */}
            <div data-aos="fade-up" data-aos-delay="200" className="w-full flex flex-row md:flex-col lg:flex-row gap-1 sm:gap-2 md:gap-4 lg:gap-2 md:w-auto">
              <OutlinedButton
                text="OFFICIAL WEBSITE"
                icon="/icon-1.svg"
                href="/games/multihop"
              />
              <SolidButton
                text="PLAY NOW"
                icon="/vector.svg"
                href="https://play.google.com/store/apps/details?id=com.SwiftNine.ProjectDellingr"
              />
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
