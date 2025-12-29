"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../../../../components/ui/button";
import { OutlinedButton } from "@/components/OutlinedButton";

export const AssetShowcaseSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gradientRef = useRef<HTMLDivElement | null>(null);
  const sunRef = useRef<HTMLDivElement | null>(null);
  const starRef = useRef<HTMLImageElement | null>(null);
  const treesRef = useRef<HTMLImageElement | null>(null);
  const mountainsRef = useRef<HTMLImageElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !gradientRef.current || !sunRef.current ||
        !starRef.current || !treesRef.current || !mountainsRef.current || !contentRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const duration = 2;

      // Set initial states
      gsap.set(gradientRef.current, { opacity: 0 });
      gsap.set(sunRef.current, { y: 400, opacity: 0 });
      gsap.set(mountainsRef.current, { opacity: 1 });
      gsap.set(treesRef.current, { y: 200, opacity: 0 });
      gsap.set(starRef.current, { x: "50vw", y: "50vh", opacity: 0 });
      gsap.set(contentRef.current, { opacity: 0 });

      // Create timeline for synchronized animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate all elements together
      tl.to(gradientRef.current, {
        opacity: 1,
        duration: duration,
        ease: "power2.out",
      }, 0)
        .to(sunRef.current, {
          y: 0,
          opacity: 0.8,
          duration: duration,
          ease: "power2.out",
        }, 0)
        .to(mountainsRef.current, {
          opacity: 1,
          duration: duration,
          ease: "power2.out",
        }, 0)
        .to(treesRef.current, {
          y: 0,
          opacity: 1,
          duration: duration,
          ease: "power2.out",
        }, 0)
        .to(starRef.current, {
          x: 0,
          y: 0,
          opacity: 1,
          duration: duration,
          ease: "power2.out",
        }, 0)
        .to(contentRef.current, {
          opacity: 1,
          duration: duration,
          ease: "power2.out",
        }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[80vh] sm:h-screen bg-black overflow-hidden"
    >
      <div
        ref={gradientRef}
        className="pointer-events-none absolute h-full inset-0 opacity-0 bg-[linear-gradient(243deg,rgba(226,221,197,1)_0%,rgba(207,255,183,1)_100%)]"
      />

      <div className="relative z-10 w-full flex justify-center items-center h-full xl:min-h-[720px]">
        {/* Sun effect - placed first so it renders behind mountains */}
        <div
          ref={sunRef}
          className="absolute top-[15px] right-[15px] w-[60px] h-[60px] sm:top-[25px] sm:right-[40px] sm:w-[100px] sm:h-[100px] md:top-[35px] md:right-[80px] md:w-[130px] md:h-[130px] xl:top-[50px] xl:right-[180px] xl:w-[180px] xl:h-[180px] bg-white rounded-full blur-[13px] opacity-80 pointer-events-none"
          style={{ zIndex: 1 }}
        />

        {/* Moving star */}
        <img
          ref={starRef}
          src="/moving star.svg"
          alt="Moving star"
          className="absolute top-[120px] left-[15px] w-[40px] h-auto sm:top-[180px] sm:left-[60px] sm:w-[50px] md:top-[230px] md:left-[120px] md:w-[60px] xl:top-[350px] xl:left-[250px] xl:w-auto pointer-events-none"
          style={{ zIndex: 5 }}
        />
        {/* Mountains - will appear in front of sun */}
        <img
          ref={mountainsRef}
          src="/pahadh2.svg"
          alt="Mountain bottom"
          className="absolute bottom-0 left-0 w-full h-auto object-cover pointer-events-none"
          style={{ zIndex: 10 }}
        />
        {/* Trees - appear in front of mountains */}
        <img
          ref={treesRef}
          src="/pahadh.svg"
          alt="Mountain top"
          className="absolute -bottom-[40px] sm:-bottom-[70px] md:-bottom-[100px] lg:-bottom-[140px] xl:-bottom-[180px] left-0 w-full h-auto object-cover pointer-events-none"
          style={{ zIndex: 20 }}
        />

        <div
          ref={contentRef}
          className="flex flex-col items-center max-w-[706px] px-4 py-[30px] sm:py-[60px] md:py-[80px] xl:py-[131px] relative z-30"
        >
          <h2   data-aos="fade-up" data-aos-delay="0"  style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }} className="bg-[linear-gradient(90deg,rgba(10,12,1,1)_0%,rgba(117,152,0,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-[28px] sm:text-[36px] md:text-[44px] xl:text-[56px] text-center tracking-[0] leading-[1.25] xl:leading-[72.8px]">
            Join the Players
          </h2>

          <p data-aos="fade-up" data-aos-delay="200" className="max-w-[600px] mt-[12px] sm:mt-[16px] md:mt-[20px] xl:mt-[25px] bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] text-center [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-transparent text-sm sm:text-base md:text-lg xl:text-xl tracking-[0] leading-[1.5] xl:leading-8">
            Compete on leaderboards, share your best runs, and be part of our
            growing gaming community.
          </p>
<div data-aos="fade-up" data-aos-delay="400">
          <OutlinedButton icon="/icon.svg" text="EXPLORE GAMES" styling={false} borderColor="#000000" textColor={"#000000"} className="mt-3 sm:mt-4 xl:mt-5"/>
          </div>
        </div>
      </div>
    </section>
  );
};
