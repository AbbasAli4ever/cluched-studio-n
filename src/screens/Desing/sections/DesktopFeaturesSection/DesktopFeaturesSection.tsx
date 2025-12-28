"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const platformIcons = [
  {
    type: "custom",
    src: "/steamdeck.png",
    anim: "fade-right",
  },
  {
    type: "image",
    src: "/image-5.png",
    anim: "fade-up-right",
  },
  {
    type: "image",
    src: "/image-3.png",
    anim: "fade-up",
  },
  {
    type: "image",
    src: "/image-4.png",
    anim: "fade-up-left",
  },
  {
    type: "image",
    src: "/image-6.png",
    anim: "fade-left",
  },
];

export const DesktopFeaturesSection = () => {
  const leftStripsRef = useRef<(HTMLDivElement | null)[]>([]);
  const rightStripsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const leftStrips = leftStripsRef.current.filter(Boolean);
    const rightStrips = rightStripsRef.current.filter(Boolean);

    // Set initial positions - both from right
    leftStrips.forEach((strip) => {
      if (strip) {
        gsap.set(strip, { x: -1000, scaleX: 0.3 });
      }
    });

    rightStrips.forEach((strip) => {
      if (strip) {
        gsap.set(strip, { x: 1000, scaleX: 0.3 });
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

    // Animate left strips (reverse order to prevent overlap)
    leftStrips.forEach((strip, index) => {
      if (strip) {
        const delay = (leftStrips.length - 1 - index) * 0.05;
        tl.to(
          strip,
          {
            x: 0,
            scaleX: 1,
            duration: 1.2,
            ease: "elastic.out(0.1, 0.2)",
          },
          delay
        );
      }
    });

    // Animate right strips
    rightStrips.forEach((strip, index) => {
      if (strip) {
        const delay = index * 0.05;
        tl.to(
          strip,
          {
            x: 0,
            scaleX: 1,
            duration: 1.2,
            ease: "elastic.out(0.1, 0.2)",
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
      className="relative w-full overflow-x-hidden min-h-[600px] sm:min-h-[700px] xl:h-[800px] bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] py-12 sm:py-16 md:py-20 xl:py-[100px]"
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full">


        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full">
          {/* Title with animated strips on sides */}
          <div className="relative w-full">
            {/* Left strips - Hidden on mobile and small tablets, visible from lg up */}
            <div className="hidden lg:absolute left-0 top-1/2 -translate-y-1/2 lg:flex gap-3 xl:gap-4 items-center h-[60px] xl:h-[70px] overflow-visible pointer-events-none">
              {[...Array(11)].map((_, index) => (
                <div
                  key={`left-${index}`}
                  ref={(el) => (leftStripsRef.current[index] = el)}
                  className={`w-[20px] xl:w-[25px] h-full skew-x-[25deg] ${
                    index <= 3 ? "bg-[rgba(147,243,19,0.25)]" : "bg-[rgba(147,243,19,0.1)]"
                  }`}
                />
              ))}
            </div>

            {/* Right strips - Hidden on mobile and small tablets, visible from lg up */}
            <div className="hidden lg:absolute right-0 top-1/2 -translate-y-1/2 lg:flex gap-3 xl:gap-4 items-center h-[60px] xl:h-[70px] overflow-visible pointer-events-none">
              {[...Array(11)].map((_, index) => (
                <div
                  key={`right-${index}`}
                  ref={(el) => (rightStripsRef.current[index] = el)}
                  className={`w-[20px] xl:w-[25px] h-full -skew-x-[25deg] ${
                    index >= 7 ? "bg-[rgba(147,243,19,0.25)]" : "bg-[rgba(147,243,19,0.1)]"
                  }`}
                />
              ))}
            </div>
<div className="overflow-hidden w-full">
            <h2 className="w-full text-3xl sm:text-4xl md:text-5xl xl:text-[56px] text-center leading-tight sm:leading-[1.3] xl:leading-[72.8px] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white tracking-[0]"  style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}
          data-aos="slide-down" data-aos-delay="0">
              Play Anywhere
            </h2>
            </div>
          </div>
<div className="overflow-hidden w-full flex justify-center">
          <p className="w-full max-w-[90%] sm:max-w-[600px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-transparent text-base sm:text-lg xl:text-xl text-center tracking-[0] leading-6 sm:leading-7 xl:leading-8"  data-aos="slide-up" data-aos-delay="0">
            High-performance gaming tailored for the most popular platforms. We
            develop natively for mobile and PC to deliver the best possible
            player experience
          </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 xl:mt-[30px] w-full max-w-full">
            {platformIcons.map((icon, index) => (
              <div key={index} className="platform-card flex items-center justify-center w-[100px] h-[100px] sm:w-[130px] sm:h-[130px] md:w-[150px] md:h-[150px] lg:w-[160px] lg:h-[160px] xl:w-[180px] xl:h-[180px]" data-aos={icon.anim} data-aos-delay="0">
                <div className="platform-card__glow" aria-hidden />
                <div className="platform-card__inner inline-flex items-center justify-center w-full h-full [background:linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(14,14,14,1)_60%,rgba(33,38,15,1)_100%)]">
                  {(
                    <div
                      className="w-[45px] h-[45px] sm:w-[55px] sm:h-[55px] md:w-[65px] md:h-[65px] lg:w-[70px] lg:h-[70px] xl:w-[75px] xl:h-[75px] bg-contain bg-center bg-no-repeat"
                      style={{ backgroundImage: `url(${icon.src})` }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        .platform-card {
          position: relative;
          padding: 1px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .platform-card__glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 170%;
          height: 170%;
          transform: translate(-50%, -50%);
          box-sizing: border-box;
          border-radius: 12px;
          background: conic-gradient(
            from 0deg,
            rgba(255, 255, 255, 0.95) 0deg,
            rgba(255, 255, 255, 0.95) 35deg,
            rgba(255, 255, 255, 0) 70deg,
            rgba(255, 255, 255, 0) 360deg
          );
          filter: blur(10px);
          transform-origin: center;
          animation: rotate-glow 4s linear infinite;
          pointer-events: none;
        }

        .platform-card__inner {
          position: relative;
          z-index: 1;
        }

        @keyframes rotate-glow {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
};
