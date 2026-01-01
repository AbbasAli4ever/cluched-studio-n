"use client";

import React, { useLayoutEffect, useRef } from "react";
import { StyledCard } from "@/components/StyledCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "One Studio. Endless Play.",
    description:
      "Multiple games, one seamless studio. Jump in instantly with zero friction, pick a game and you're playing in seconds.",
    image: "/slideimg1.png",
  },
  {
    title: "Immersive & Polished Experiences",
    description:
      "Bold visuals, fluid animations, cinematic sound, and responsive controls come together for gameplay that feels smooth, fair, and deeply engaging.",
    image: "/slideimg2.png",
  },
  {
    title: "Always Fresh, Always Fun",
    description: "New games, updates, and challenges keep things exciting.",
    image: "/game-1.png",
  },
  {
    title: "Gaming that moves with you",
    description:
      "From quick sessions to deep play, across phones, computers, and consoles, optimized performance lets your games follow your mood and your device, no lag, no limits, just smooth, immersive gameplay that feels right every time you play.",
    image: "/game-1.png",
  },
];

export const WireframeDisplaySection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const scrollDistance = features.length * 650; // Match pin distance to slide count so the next section can't overlap

      // Determine start position based on screen size
      const isMobile = window.innerWidth < 1024; // lg breakpoint
      const startPosition = isMobile ? "center center+=20" : "center center+=50";

      // Set initial states
      contentRefs.current.forEach((content, index) => {
        if (!content) return;
        if (index === 0) {
          gsap.set(content, { opacity: 1, y: 0 });
        } else {
          gsap.set(content, { opacity: 0, y: 100 });
        }
      });

      imageRefs.current.forEach((image, index) => {
        if (!image) return;
        if (index === 0) {
          gsap.set(image, { opacity: 1, x: 0, y: 0 });
        } else {
          gsap.set(image, { opacity: 0, x: -150, y: 150 });
        }
      });

      // Create scroll-triggered timeline with pinning
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: startPosition,
          end: `+=${scrollDistance}`, // Creates a longer scroll distance for the animations
          scrub: 1,
          pin: sectionRef.current, // Pin the section while scrolling
          pinSpacing: true, // Ensure proper spacing
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1, // Ensure this pin runs early so later triggers position correctly
        },
      });

      // Animate progress bar throughout the entire scroll
      tl.fromTo(
        progressBarRef.current,
        { width: "0%" },
        {
          width: "100%",
          duration: 1,
          ease: "none",
        },
        0
      );

      // Animate each slide transition
      features.forEach((_, index) => {
        const slideProgress = 1 / features.length;
        const slideStart = index * slideProgress;
        const slideEnd = (index + 1) * slideProgress;

        if (index === 0) {
          // First slide: visible from start
          tl.to(
            contentRefs.current[0],
            {
              opacity: 1,
              y: 0,
              duration: 0.01,
              ease: "none",
            },
            slideStart
          );

          tl.to(
            imageRefs.current[0],
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.01,
              ease: "none",
            },
            slideStart
          );

          // Fade out first slide at the end
          tl.to(
            contentRefs.current[0],
            {
              opacity: 0,
              y: -100,
              duration: 0.15,
              ease: "power2.in",
            },
            slideEnd - 0.15
          );

          tl.to(
            imageRefs.current[0],
            {
              opacity: 0,
              duration: 0.15,
              ease: "power2.in",
            },
            slideEnd - 0.15
          );

          // Fade in second slide right after first starts fading out
          tl.fromTo(
            contentRefs.current[1],
            { opacity: 0, y: 100 },
            {
              opacity: 1,
              y: 0,
              duration: 0.2,
              ease: "power2.out",
            },
            slideEnd - 0.1
          );

          tl.fromTo(
            imageRefs.current[1],
            { opacity: 0, x: -150, y: 150 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.25,
              ease: "power2.out",
            },
            slideEnd - 0.1
          );
        } else if (index > 0 && index < features.length - 1) {
          // Middle slides: already faded in, now hold and then fade out
          // Fade out current slide
          tl.to(
            contentRefs.current[index],
            {
              opacity: 0,
              y: -100,
              duration: 0.15,
              ease: "power2.in",
            },
            slideEnd - 0.15
          );

          tl.to(
            imageRefs.current[index],
            {
              opacity: 0,
              duration: 0.15,
              ease: "power2.in",
            },
            slideEnd - 0.15
          );

          // Fade in next slide
          tl.fromTo(
            contentRefs.current[index + 1],
            { opacity: 0, y: 100 },
            {
              opacity: 1,
              y: 0,
              duration: 0.2,
              ease: "power2.out",
            },
            slideEnd - 0.1
          );

          tl.fromTo(
            imageRefs.current[index + 1],
            { opacity: 0, x: -150, y: 150 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.25,
              ease: "power2.out",
            },
            slideEnd - 0.1
          );
        }
        // Last slide stays visible, no fade out needed
      });

      // Add a hold period at the end to show the last slide fully before unpinning
      tl.to({}, { duration: 0.3, ease: "none" });

      // Recalculate all ScrollTriggers after pinning so later animations stay in sync
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] overflow-hidden"
    >
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-24 lg:px-24 lg:py-32 xl:px-[200px] xl:py-[200px]">
          <div className="flex flex-col gap-2 sm:gap-3 mb-6 sm:mb-8 xl:mb-[31px]">
            <div className="overflow-hidden" data-aos="slide-down" data-aos-delay="0">
            <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#9e9e9e] text-sm sm:text-base md:text-lg xl:text-xl tracking-[0] leading-tight sm:leading-normal xl:leading-[36.6px]">
              BUILT FOR PLAYERS
            </div>
            </div>
<div className="overflow-hidden">
            <h2
              className="[font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[56px] tracking-[0] leading-tight xl:leading-[61.6px] max-w-full xl:max-w-[510px]"
              style={{
                fontFamily: "'Hitmarker Normal', sans-serif",
                fontWeight: 700,
              }}
               data-aos="slide-down" data-aos-delay="0"
            >
              What you can Expect
            </h2>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-16 xl:gap-[223px] items-start">
            {/* Image Container */}
            <div className="flex-shrink-0 relative w-full max-w-[280px] h-[360px] sm:w-[280px] sm:h-[360px] md:w-[300px] md:h-[387px] xl:w-[312px] xl:h-[403px] overflow-visible mx-auto lg:mx-0">
              {features.map((feature, index) => (
                <div
                  key={index}
                  ref={(el) => (imageRefs.current[index] = el)}
                  className="absolute top-0 left-0 origin-center w-full h-full"
                >
                  <StyledCard
                    width="100%"
                    height="100%"
                    image={feature.image}
                  />
                </div>
              ))}
            </div>

            {/* Text Container */}
            <div className="flex-1 w-full max-w-full lg:max-w-[505px] relative min-h-[200px] sm:min-h-[250px] md:min-h-[280px] xl:h-[300px]">
              {features.map((feature, index) => (
                <div
                  key={index}
                  ref={(el) => (contentRefs.current[index] = el)}
                  className="absolute top-0 left-0 w-full flex items-start gap-2 sm:gap-[9px]"
                >
                  <div className="relative mt-0.5 sm:mt-1 w-4 h-4 sm:w-5 sm:h-5 bg-[#1d1d1d] rounded-[10px] flex-shrink-0">
                    <div className="absolute top-0.5 left-0.5 sm:top-1 sm:left-1 w-3 h-3 bg-app-primary rounded-md" />
                  </div>

                  <div className="flex flex-col gap-2 sm:gap-3 md:gap-4 flex-1">
                    <h3
                      className="[font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white text-xl sm:text-2xl md:text-[28px] xl:text-[32px] tracking-[0] leading-tight xl:leading-[35.2px]"
                      style={{
                        fontFamily: "'Hitmarker Normal', sans-serif",
                        fontWeight: 700,
                      }}
                    >
                      {feature.title}
                    </h3>

                    <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#ffffff] text-sm sm:text-base md:text-lg xl:text-xl tracking-[0] leading-6 sm:leading-7 xl:leading-8">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6 sm:mt-8 md:mt-10 xl:mt-[34px]">
            <div className="w-full max-w-full xl:max-w-[1040px] h-1 sm:h-[5px] bg-[#1d1d1d] rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full bg-app-primary rounded-full"
                style={{ width: "0%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
