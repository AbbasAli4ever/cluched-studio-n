"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRightIcon } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import Link from "next/link";

const blogPosts = [
  {
    slug: "casual-games-stress-relievers",
    image: "/high-angle-hands-holding-controller.jpg",
    title: "Why Casual Games Are the Best Stress Relievers",
    description:
      "Life is loud. The notifications never stop; the days fly by, and it seems nearly impossible to find the time to truly unplug.",
  },
  {
    slug: "mobile-gaming-revolution",
    image: "/Rectangle39.png",
    title: "The Gaming Revolution: More Than Just a Trend",
    description:
      "Mobile gaming has evolved from simple time-killers to sophisticated entertainment experiences that rival traditional platforms.",
  },
  {
    slug: "cross-platform-gaming-future",
    image: "/gamer-playing-online-game-smart-phone-dark-room-e-sport-games-compilation-internet-championship-person.jpg",
    title: "Why cross-platform gaming is the future",
    description:
      "The world of gaming is changing rapidly, and the trend is clear: gamers want freedom",
  },
];

export const BlogSection = ()  => {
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
    <section ref={sectionRef} className="relative overflow-hidden w-full pt-12 sm:pt-16 md:pt-20 xl:pt-24 pb-24 sm:pb-32 md:pb-40 xl:pb-48 bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)]">
      <div className=" mx-auto px-4">
         <div className="relative w-full max-w-[1440px] mx-auto">
            {/* Left strips - Hidden on mobile, visible on larger screens */}
            <div className="hidden xl:flex absolute left-0 top-1/2 -translate-y-1/2 gap-7 items-center h-[70px] overflow-visible pointer-events-none">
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

            {/* Right strips - Hidden on mobile, visible on larger screens */}
            <div className="hidden xl:flex absolute right-0 top-1/2 -translate-y-1/2 gap-7 items-center h-[70px] overflow-visible pointer-events-none">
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
<div className="overflow-hidden">
            <h2 className="w-full text-[32px] sm:text-[40px] md:text-[48px] xl:text-[56px] bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent leading-[1.3] xl:leading-[72.8px] tracking-[0] text-center "  style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,

          }}
          data-aos="slide-down" data-aos-delay="0">
              Blogs
            </h2>
            </div>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto mt-12 sm:mt-20 md:mt-28 xl:mt-[150px]" data-aos="zoom-in-up" data-aos-delay="0">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="bg-transparent border-none group cursor-pointer"
            >
              <CardContent className="p-0 flex flex-col gap-5">
                 <Card
                      className={`relative overflow-visible bg-transparent border-0 transition-transform duration-500 ease-in-out md:group-hover:-translate-y-16 w-full max-w-[329px] mx-auto`}
                      style={{ height: "295px" }}
                    >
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
                            {/* Background image (optional) */}
                            {post.image && (
                              <img
                                className="absolute inset-0 w-full h-full object-cover z-[3]"
                                alt=""
                                src={post.image}
                              />
                            )}
                          </div>
                        </div>

                        {/* Decorative vertical vector line on the right - follows the diagonal cut */}
                        <div
                          className={`absolute -top-[3px] -right-[10px] w-[130px] h-[298px] pointer-events-none z-10 `}
                        >
                          <svg
                            className="absolute top-0 right-1 w-full h-full"
                            viewBox="0 0 72 295"
                            preserveAspectRatio="xMidYMid meet"
                          >
                            <defs>
                              <linearGradient id={`vectorGradient-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#EBF3D2" />
                                <stop offset="100%" stopColor="#C1F611" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M 0 0 L 3 0.5 L 100 100 L 100 558 L 97 558 L 97 100.5 L 0 3 Z"
                              fill={`url(#vectorGradient-${index})`}
                            />
                          </svg>
                        </div>

                        {/* Gradient Background - Separate layer */}


                        {/* Content Container - Above gradient */}


                      </CardContent>
                    </Card>

                <div className="flex flex-col gap-0 relative">
                  <h3 className="[font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-[#ffffff] text-lg sm:text-xl tracking-[0] leading-[1.3] sm:leading-[26px] transition-transform duration-500 ease-in-out md:group-hover:-translate-y-16" style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}>
                    {post.title}
                  </h3>

                  {/* Mobile: Always visible, Desktop: Show on hover */}
                  <div className="flex flex-col gap-4 sm:gap-6 mt-4 opacity-100 translate-y-0 md:absolute md:top-[34px] md:left-0 md:right-0 md:opacity-0 md:transform md:translate-y-16 md:transition-all md:duration-500 md:ease-in-out md:group-hover:opacity-100 md:group-hover:-translate-y-10">
                    <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#ffffff] text-sm sm:text-base tracking-[-0.16px] leading-[1.6] sm:leading-[25.6px]">
                      {post.description}
                    </p>

                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1 w-fit"
                    >
                      <span className="[font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-white text-lg sm:text-xl text-center tracking-[0] leading-[18px] underline whitespace-nowrap">
                        LEARN MORE
                      </span>
                      <ChevronRightIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
