"use client"
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { SolidButton2 } from "@/components/SolidButton2";

const gamesData = [
  {
    id: 1,
    title: "Chrono Blades",
    description:
      "Race through cyberpunk streets in this high-speed action game.",
    image: "/multihop/slide3.jpg",
    vector: "/vector-36-1.svg",
    size: "small",
  },
  {
    id: 2,
    title: "Project Eclipse",
    description:
      "A stealth action game where survival depends on light and shadow.",
    image: "/game-1.png",
    vector: "/vector-36-1.svg",
    size: "large",
  },
  {
    id: 3,
    title: "Mystic Skies",
    description:
      "Explore the mysteries of space in this epic adventure game.",
    image: "/multihop/slide1.jpg",
    vector: "/vector-36-1.svg",
    size: "small",
  },
];

export const MediaFrameSection = () => {
  const stripsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const containerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gradientRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(1); // Default to center card
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Detect screen size changes
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1280); // xl breakpoint is 1280px
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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

  // Animate cards and content when active card changes (Desktop only)
  useEffect(() => {
    // Skip all animations on mobile - mobile has separate cards
    if (isMobile) {
      return;
    }

    // Desktop animations only
    cardRefs.current.forEach((card, index) => {
      if (card) {
        const isActive = index === activeCardIndex;

        // Animate card scale only (not opacity)
        gsap.to(card, {
          scale: isActive ? 1 : 0.75,
          duration: 0.5,
          ease: "power2.out",
        });
      }
    });

    // Animate background image opacity separately
    imageRefs.current.forEach((image, index) => {
      if (image) {
        const isActive = index === activeCardIndex;

        // Animate image opacity
        gsap.to(image, {
          opacity: isActive ? 1 : 0.4,
          duration: 0.5,
          ease: "power2.out",
        });
      }
    });

    // Animate the content container (description + button)
    contentRefs.current.forEach((content, index) => {
      if (content) {
        const isActive = index === activeCardIndex;

        if (isActive) {
          // Slide up and fade in
          gsap.to(content, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          });
        } else {
          // Slide down and fade out - increased distance
          gsap.to(content, {
            y: 200,
            opacity: 0,
            duration: 0.4,
            ease: "power2.in",
          });
        }
      }
    });

    // Animate the gradient background overlay separately
    gradientRefs.current.forEach((gradient, index) => {
      if (gradient) {
        const isActive = index === activeCardIndex;

        if (isActive) {
          // Fade in and slide up the gradient background
          gsap.to(gradient, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
          });
        } else {
          // Fade out and slide down the gradient background
          gsap.to(gradient, {
            opacity: 0,
            y: 50,
            duration: 0.4,
            ease: "power2.in",
          });
        }
      }
    });

    // Animate the title position and keep opacity at 100%
    titleRefs.current.forEach((title, index) => {
      if (title) {
        const isActive = index === activeCardIndex;

        if (isActive) {
          // Return to original position, maintain full opacity
          gsap.to(title, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          });
        } else {
          // Slide down to near the bottom of the card, keep full opacity
          gsap.to(title, {
            y: 110,
            opacity: 1, // Force opacity to 1 even when parent card has lower opacity
            duration: 0.4,
            ease: "power2.in",
          });
        }
      }
    });
  }, [activeCardIndex, isMobile]);
  return (
    <section id="games" ref={sectionRef} className="relative w-full bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] py-12 sm:py-16 md:py-24 lg:py-32 xl:py-[200px]">
     <div className="absolute w-full top-0 left-0 h-[80px] sm:h-[100px] xl:h-[138px] overflow-hidden pointer-events-none">
        {/* Vignette effect - darker on sides */}

        {/* Diagonal stripes container */}
        <div className="absolute inset-0 flex gap-4 sm:gap-12 xl:gap-16 items-center justify-center">
          <div
            ref={(el) => (stripsRef.current[0] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[1] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[2] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[3] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[4] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[5] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[6] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[7] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[8] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[9] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[10] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
          <div
            ref={(el) => (stripsRef.current[11] = el)}
            className="w-[25px] sm:w-[45px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.03)] skew-x-[25deg]"
          />
        </div>

        {/* Top fade effect */}
      </div>

      <div className="flex justify-center mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-[92px] overflow-hidden px-4">
        <h2 className="bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-3xl sm:text-4xl md:text-5xl xl:text-[56px] leading-tight xl:leading-[72.8px] whitespace-nowrap text-center tracking-[0]"
         style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }} data-aos="slide-down" data-aos-delay="0">
          Upcoming Games
        </h2>
      </div>

      {/* Mobile Cards - Always Active, No GSAP */}
      <div className="xl:hidden grid grid-cols-1 lg:grid-cols-2 justify-center items-center gap-6 px-4" data-aos="zoom-in-up" data-aos-delay="0">
        {gamesData.map((game, index) => (
          <div
            key={`mobile-${game.id}`}
            className="relative overflow-visible bg-transparent border-0 w-full mx-auto max-w-[380px] sm:max-w-[400px] md:max-w-[420px] h-[480px] sm:h-[520px]"
          >
            <Card className="relative overflow-visible bg-transparent border-0 w-full h-full">
              <CardContent className="p-0 relative w-full h-full">
                {/* Gradient border container with clipped corner */}
                <div
                  className="absolute inset-0 p-[1px] bg-[linear-gradient(180deg,#EBF3D2_0%,#C1F611_100%)] z-[1]"
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 100px) 0, 100% 100px, 100% 100%, 0 100%)",
                  }}
                >
                  {/* Inner container with clipped corner */}
                  <div
                    className="w-full h-full bg-black relative z-[2]"
                    style={{
                      clipPath: "polygon(0 0, calc(100% - 100px) 0, 100% 100px, 100% 100%, 0 100%)",
                    }}
                  >
                    {/* Background image - Always full opacity */}
                    <img
                      className="absolute inset-0 w-full h-full object-cover z-[3] opacity-100"
                      alt={game.title}
                      src={game.image}
                    />
                  </div>
                </div>

                {/* Decorative vertical vector line on the right */}
                <div className="absolute -top-[4px] -right-2 w-[90px] sm:w-[102px] h-[480px] sm:h-[520px] pointer-events-none z-10">
                  <svg
                    className="absolute top-0 right-0 w-full h-full"
                    viewBox="0 0 102 518"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <defs>
                      <linearGradient id={`vectorGradient-mobile-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#EBF3D2" />
                        <stop offset="100%" stopColor="#C1F611" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0 0 L 2 1 L 100 100 L 100 538 L 98 538 L 98 102 L 0 3.5 Z"
                      fill={`url(#vectorGradient-mobile-${index})`}
                    />
                  </svg>
                </div>

                {/* Gradient Background - Always visible */}
                <div className="absolute overflow-hidden left-[1px] bottom-[1px] w-[calc(100%-2px)] h-[380px] sm:h-[420px] bg-[linear-gradient(3deg,rgba(0,0,0,1)_13%,rgba(0,0,0,1)_46%,rgba(3,8,11,0.57)_70%,rgba(66,101,119,0)_100%)] z-[5] pointer-events-none opacity-100" />

                {/* Content Container - Always visible */}
                <div className="absolute overflow-hidden left-[1px] bottom-[1px] flex flex-col items-start justify-end w-[calc(100%-2px)] h-[380px] sm:h-[420px] pb-5 sm:pb-6 px-5 sm:px-6 z-[6]">
                  <div className="flex flex-col gap-1 sm:gap-[4.44px] w-full">
                    {/* Title - Always visible */}
                    <h3
                      className="w-full [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-[#ffffff] tracking-[0] text-xl sm:text-2xl leading-tight opacity-100"
                      style={{
                        fontFamily: "'Hitmarker Normal', sans-serif",
                        fontWeight: 700,
                      }}
                    >
                      {game.title}
                    </h3>

                    {/* Content - Always visible */}
                    <div className="flex flex-col items-start justify-center w-full gap-3 sm:gap-[14.22px] opacity-100">
                      <p className="w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#ffffff] tracking-[-0.14px] text-sm sm:text-base leading-relaxed">
                        {game.description}
                      </p>
                      <SolidButton2 text="GET NOTIFIED" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {/* Desktop Cards - With GSAP Animations */}
      <div
        className="hidden xl:flex flex-row justify-center items-end gap-0 px-0"
        onMouseLeave={() => setActiveCardIndex(1)}
        data-aos="zoom-in-up" data-aos-delay="0"
      >
        {gamesData.map((game, index) => {
          return (
            <div
              key={`desktop-${game.id}`}
              ref={(el) => (cardRefs.current[index] = el)}
              className="relative overflow-visible bg-transparent border-0 w-[427.42px] h-[558.04px] cursor-pointer"
              onMouseEnter={() => setActiveCardIndex(index)}
            >
              <Card className="relative overflow-visible bg-transparent border-0 w-full h-full">
              <CardContent className="p-0 relative w-full h-full">
              {/* Gradient border container with clipped corner */}
              <div
                className="absolute inset-0 p-[1px] bg-[linear-gradient(180deg,#EBF3D2_0%,#C1F611_100%)] z-[1]"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 100px) 0, 100% 100px, 100% 100%, 0 100%)",
                }}
              >
                {/* Inner container with clipped corner */}
                <div
                  className="w-full h-full bg-black relative z-[2]"
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 100px) 0, 100% 100px, 100% 100%, 0 100%)",
                  }}
                >
                  {/* Background image */}
                  <img
                    ref={(el) => (imageRefs.current[index] = el)}
                    className="absolute inset-0 w-full h-full object-cover z-[3]"
                    alt={game.title}
                    src={game.image}
                  />
                </div>
              </div>

              {/* Decorative vertical vector line on the right - follows the diagonal cut */}
              <div
                className="absolute -top-[4px] -right-2 w-[102px] h-[561px] pointer-events-none z-10"
              >
                <svg
                  className="absolute top-0 right-0 w-full h-full"
                  viewBox="0 0 102 558"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <linearGradient id={`vectorGradient-desktop-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#EBF3D2" />
                      <stop offset="100%" stopColor="#C1F611" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 0 L 2 1 L 100 100 L 100 558 L 98 558 L 98 102 L 0 3.5 Z"
                    fill={`url(#vectorGradient-desktop-${index})`}
                  />
                </svg>
              </div>

              {/* Gradient Background - Separate layer */}
              <div
                ref={(el) => (gradientRefs.current[index] = el)}
                className="absolute overflow-hidden left-[1px] bottom-[1px] w-[calc(100%-2px)] h-[449px] bg-[linear-gradient(3deg,rgba(0,0,0,1)_13%,rgba(0,0,0,1)_46%,rgba(3,8,11,0.57)_70%,rgba(66,101,119,0)_100%)] z-[5] pointer-events-none"
              />

              {/* Content Container - Above gradient */}
              <div
                ref={(el) => (containerRefs.current[index] = el)}
                className="absolute overflow-hidden left-[1px] bottom-[1px] flex flex-col items-start justify-end w-[calc(100%-2px)] h-[449px] pb-[28.44px] px-[28.44px] z-[6]"
              >
                <div className="flex flex-col gap-[4.44px] w-full">
                  {/* Title - Slides down on inactive cards */}
                  <h3
                    ref={(el) => (titleRefs.current[index] = el)}
                    className="w-full [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-[#ffffff] tracking-[0] text-[28.4px] leading-[34.1px]"
                   style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}
                  >
                    {game.title}
                  </h3>

                  {/* Content - Slides down when inactive */}
                  <div
                    ref={(el) => (contentRefs.current[index] = el)}
                    className="flex flex-col items-start justify-center w-full gap-[14.22px]"
                  >
                    <p className="w-full [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#ffffff] tracking-[-0.14px] text-[14.2px] leading-[22.7px]">
                      {game.description}
                    </p>

                   <SolidButton2 text="GET NOTIFIED" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          </div>
          );
        })}
      </div>
    </section>
  );
};
