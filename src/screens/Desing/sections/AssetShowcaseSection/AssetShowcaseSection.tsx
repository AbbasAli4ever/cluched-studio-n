"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../../../../components/ui/button";

export const AssetShowcaseSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gradientRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !gradientRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set(gradientRef.current, { opacity: 0 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        onEnter: () => {
          gsap.to(gradientRef.current, {
            opacity: 1,
            duration: 2,
            ease: "power2.out",
          });
        },
        onLeaveBack: () => {
          gsap.to(gradientRef.current, {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black overflow-hidden"
    >
      <div
        ref={gradientRef}
        className="pointer-events-none absolute inset-0 opacity-0 bg-[linear-gradient(243deg,rgba(226,221,197,1)_0%,rgba(207,255,183,1)_100%)]"
      />

      <div className="relative z-10 w-full flex justify-center items-center bg-[url(/background.png)] bg-[length:100%_100%] bg-no-repeat min-h-[720px]">
        <div className="flex flex-col items-center max-w-[706px] px-4 py-[131px]">
          <h2    style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }} className="bg-[linear-gradient(90deg,rgba(10,12,1,1)_0%,rgba(117,152,0,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-[56px] text-center tracking-[0] leading-[72.8px]">
            Join the Players
          </h2>

          <p className="max-w-[600px] mt-[25px] bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] text-center [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-transparent text-xl tracking-[0] leading-8">
            Compete on leaderboards, share your best runs, and be part of our
            growing gaming community.
          </p>

          <Button className="mt-[42px] w-64 h-[60px] bg-[url(/rectangle-5-1.svg)] bg-[length:100%_100%] bg-no-repeat border-0 hover:opacity-90">
            <div className="flex gap-2 items-center">
              <img className="w-7 h-7" alt="Icon" src="/icon.svg" />
              <span className="bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-transparent text-xl text-center tracking-[0] leading-[40.0px] whitespace-nowrap">
                JOIN THE COMMUNITY
              </span>
            </div>
          </Button>
        </div>
      </div>
    </section>
  );
};
