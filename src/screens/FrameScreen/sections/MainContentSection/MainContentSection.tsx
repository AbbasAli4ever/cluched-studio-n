"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const MainContentSection = (): JSX.Element => {
  const textRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!textRef.current || !sectionRef.current) return;

    const text = textRef.current.textContent || "";
    const words = text.split(" ");

    // Clear existing content and wrap each word in a span
    textRef.current.innerHTML = words
      .map((word) => `<span class="word" style="color: rgba(255, 176, 56, 0.3); display: inline-block;">${word}</span>`)
      .join(" ");

    const wordElements = Array.from(textRef.current.querySelectorAll(".word")) as HTMLElement[];

    // Create scroll-triggered timeline with pinning
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2500",
        pin: true,
        scrub: 1,
        pinSpacing: true,
      },
    });

    // Animate all words with stagger effect and gradient color change
    tl.to(wordElements, {
      color: "transparent",
      backgroundImage: "linear-gradient(179deg, rgba(255, 176, 56, 1) 0.82%, rgba(233, 224, 169, 1) 118.89%)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      duration: 1,
      stagger: 0.05,
      ease: "power1.inOut",
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full min-h-[100vh] sm:min-h-[700px] md:min-h-[800px] lg:min-h-[900px] xl:min-h-screen bg-white z-10">
      <img
        className="absolute top-0 left-0 w-full h-full object-cover"
        alt="Freepik i need a"
        src="/multihop/freepik--i-need-a-group-cinematic-shot-of-these-img1-img2-i--647.png"
      />

      {/* Dark shadow overlay on left half for text visibility */}
      <div
        className="absolute top-0 left-0 w-full xl:w-[780px] h-full"
        style={{ background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8) 10%, rgba(0, 0, 0, 0.8) 75%, transparent 100%)' }}
      />

      <div className="flex flex-col w-full px-4 sm:px-6 md:px-12 lg:px-16 xl:w-[755px] items-start absolute top-1/2 -translate-y-1/2 left-0 xl:left-[50px]">
        <div className="flex flex-col items-start justify-start"
          style={{
            fontFamily: "'Hitmarker Condensed Bold', sans-serif",
            fontWeight: 700,
          }}>
        <div className="relative flex items-center justify-center flex-wrap">
        <div className="font-bold text-[#d9d9d9] text-[52px] sm:text-[40px] md:text-[52px] lg:text-[64px] xl:text-[76px] tracking-[0] leading-[1.13]">
          The Chase
        </div>

        <img
          className="w-[38px] h-[34px] sm:w-[38px] sm:h-[34px] md:w-[50px] md:h-[44px] lg:w-[58px] lg:h-[51px] xl:w-[65px] xl:h-[57px] object-cover mx-1 sm:mx-2"
          alt="Character"
          src="/multihop/character-6-1.png"
        />
         <div className="font-bold text-[#d9d9d9] text-[52px] sm:text-[40px] md:text-[52px] lg:text-[64px] xl:text-[76px] tracking-[0] leading-[1.13]">
           That
        </div>
        </div>
         <div className="font-bold text-[#d9d9d9] text-[52px] sm:text-[40px] md:text-[52px] lg:text-[64px] xl:text-[76px] tracking-[0] leading-[1.13]">
           That Never Ends
        </div>
        </div>

        <div className="w-full">
          <div
            ref={textRef}
            className="font-medium text-[28px] sm:text-[22px] md:text-[26px] lg:text-[30px] xl:text-[35px] tracking-[-1.12px] leading-[1.4] sm:leading-[1.43]"

          >
            He wasn't always running. He was once the Guardian of Balance and tried to protect the multiverse from a devastating experiment, but everything went wrong. The shadow spreads over the world, chasing him relentlessly.
          </div>
        </div>
      </div>

      <div className="absolute top-[30px] sm:top-[40px] xl:top-[57px] left-[40px] sm:left-[50px] xl:left-[76px] w-[150px] h-[143px] sm:w-[200px] sm:h-[190px] xl:w-[303px] xl:h-[287px] bg-[#ffa621] rounded-[151.5px/143.5px] blur-[277.5px] opacity-30" />

      <div className="hidden xl:block absolute top-[271px] left-[825px] w-[919px] h-[870px] bg-x-590177 rounded-[459.5px/435px] blur-[500px] opacity-30" />
    </section>
  );
};
