"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const platformIcons = [
  {
    type: "custom",
    content: (
      <div className="relative w-[75px] h-[75px]">
        <div className="relative top-[calc(50.00%_-_32px)] left-[calc(50.00%_-_24px)] w-[50px] h-[66px]">
          <img
            className="absolute top-0 left-[17px] w-[33px] h-[66px]"
            alt="Mask group"
            src="/mask-group.png"
          />
          <div className="absolute top-[calc(50.00%_-_17px)] left-[calc(50.00%_-_25px)] w-[34px] h-[34px] bg-white rounded-[17px] border border-solid border-[#ffffff]" />
        </div>
      </div>
    ),
  },
  {
    type: "image",
    src: "/image-5.png",
  },
  {
    type: "image",
    src: "/image-3.png",
  },
  {
    type: "image",
    src: "/image-4.png",
  },
  {
    type: "image",
    src: "/image-6.png",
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
        toggleActions: "play none none none",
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
      className="relative w-full bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] py-[100px]"
    >
      <div className="relative max-w-[1440px] mx-auto px-4">
    

        <div className="flex flex-col items-center gap-6">
          {/* Title with animated strips on sides */}
          <div className="relative w-full max-w-[1440px]">
            {/* Left strips */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 flex gap-4 items-center h-[70px] overflow-visible pointer-events-none">
              {[...Array(11)].map((_, index) => (
                <div
                  key={`left-${index}`}
                  ref={(el) => (leftStripsRef.current[index] = el)}
                  className={`w-[25px] h-full skew-x-[25deg] ${
                    index <= 3 ? "bg-[rgba(147,243,19,0.25)]" : "bg-[rgba(147,243,19,0.1)]"
                  }`}
                />
              ))}
            </div>

            {/* Right strips */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-4 items-center h-[70px] overflow-visible pointer-events-none">
              {[...Array(11)].map((_, index) => (
                <div
                  key={`right-${index}`}
                  ref={(el) => (rightStripsRef.current[index] = el)}
                  className={`w-[25px] h-full -skew-x-[25deg] ${
                    index >= 7 ? "bg-[rgba(147,243,19,0.25)]" : "bg-[rgba(147,243,19,0.1)]"
                  }`}
                />
              ))}
            </div>

            <h2 className="w-full text-[56px] text-center leading-[72.8px] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white tracking-[0]"  style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}>
              Play Anywhere
            </h2>
          </div>

          <p className="w-full max-w-[600px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-transparent text-xl text-center tracking-[0] leading-8">
            High-performance gaming tailored for the most popular platforms. We
            develop natively for mobile and PC to deliver the best possible
            player experience
          </p>

          <div className="flex items-center justify-center gap-4 mt-[30px]">
            {platformIcons.map((icon, index) => (
              <div key={index} className="platform-card flex items-center justify-center w-[180px] h-[180px]">
                <div className="platform-card__glow" aria-hidden />
                <div className="platform-card__inner inline-flex items-center justify-center w-full h-full [background:linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(14,14,14,1)_60%,rgba(33,38,15,1)_100%)]">
                  {icon.type === "custom" ? (
                    icon.content
                  ) : (
                    <div
                      className="w-[75px] h-[75px] bg-[100%_100%]"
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
