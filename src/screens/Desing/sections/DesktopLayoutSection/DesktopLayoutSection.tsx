"use client"
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Button } from "../../../../components/ui/button";
import Link from "next/link";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const navigationLinks = [
  { label: "Games", href: "/games" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const downloadButtons = [
  {
    icon: "/play-store.png",
    label: "Play Store",
    href: "https://play.google.com/store/apps/details?id=com.SwiftNine.ProjectDellingr",
  },
  {
    icon: "/app-store.png",
    label: "App Store",
    href: "https://apps.apple.com/",
  },
];

export const DesktopLayoutSection = () => {
  const stripsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftLineRef = useRef<HTMLImageElement>(null);
  const rightLineRef = useRef<HTMLImageElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const strips = stripsRef.current.filter(Boolean);
    const totalStrips = strips.length;
    const halfPoint = Math.floor(totalStrips / 2);
    const isXl = window.innerWidth >= 1280; // xl breakpoint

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

    // Set initial positions for lines, nav, and buttons
    if (leftLineRef.current) gsap.set(leftLineRef.current, { x: -700, opacity: 0 });
    if (rightLineRef.current) gsap.set(rightLineRef.current, { x: 700, opacity: 0 });

    // For nav and buttons, use opacity-only animation on mobile/tablet
    if (navRef.current) {
      if (isXl) {
        gsap.set(navRef.current, { x: -300, opacity: 0 });
      } else {
        gsap.set(navRef.current, { opacity: 0 });
      }
    }

    if (buttonsRef.current) {
      if (isXl) {
        gsap.set(buttonsRef.current, { x: 300, opacity: 0 });
      } else {
        gsap.set(buttonsRef.current, { opacity: 0 });
      }
    }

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

    // Animate lines
    if (leftLineRef.current) {
      tl.to(
        leftLineRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        },
        0.6
      );
    }

    if (rightLineRef.current) {
      tl.to(
        rightLineRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        },
        0.6
      );
    }

    // Animate navigation
    if (navRef.current) {
      if (isXl) {
        // Desktop: animate from left
        tl.to(
          navRef.current,
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          0.8
        );
      } else {
        // Mobile/Tablet: fade in only
        tl.to(
          navRef.current,
          {
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          0.8
        );
      }
    }

    // Animate buttons
    if (buttonsRef.current) {
      if (isXl) {
        // Desktop: animate from right
        tl.to(
          buttonsRef.current,
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          0.8
        );
      } else {
        // Mobile/Tablet: fade in only
        tl.to(
          buttonsRef.current,
          {
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          0.8
        );
      }
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <footer className="relative w-full bg-black overflow-hidden">
      <div ref={sectionRef} className="relative w-full h-[500px] sm:h-[600px] md:h-[650px] lg:h-[670px] xl:h-[684px] overflow-hidden">
        {/* Logo/GIF - Responsive positioning and sizing */}
        <img
          className="absolute top-[50%] sm:top-[405px] left-[50%] -translate-x-1/2 -translate-y-1/2 w-full h-auto sm:w-[400px] md:w-[600px] lg:w-[700px] xl:w-[860px] xl:h-[483px] object-cover"
          alt="Clutched"
          src="/clutched1.gif"
        />

        {/* Right Line - Hidden on mobile, visible from md up */}
        <img
          ref={rightLineRef}
          className="hidden md:block absolute md:top-[420px] lg:top-[440px] xl:top-[450px] right-0 md:w-[300px] lg:w-[450px] xl:w-[618px] h-0.5"
          alt="Line"
          src="/line-1.svg"
        />

        {/* Navigation - Responsive layout */}
        <nav
          ref={navRef}
          className="flex justify-center items-center gap-3 sm:gap-4 md:gap-6 xl:gap-[37px] absolute top-[300px] left-1/2 -translate-x-1/2 sm:top-[420px] md:top-[470px] lg:top-[490px] xl:top-[504px] xl:left-[151px] xl:translate-x-0 px-4 xl:px-0"
        >
          {navigationLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="relative w-fit mt-[-1.00px] [font-family:'Hitmarker_Text-Regular',Helvetica] font-normal text-[#9e9e9e] text-base sm:text-base md:text-lg xl:text-xl tracking-[0] leading-[20px] sm:leading-[24px] xl:leading-[30.0px] whitespace-nowrap hover:text-white transition-colors cursor-pointer"
              style={{
                fontFamily: "'Hitmarker Condensed', sans-serif",
                fontWeight: 400,
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Download Buttons - Responsive layout */}
        <div
          ref={buttonsRef}
          className="flex justify-center items-center gap-3 sm:gap-4 xl:gap-5 absolute top-[380px] left-1/2 -translate-x-1/2 sm:top-[460px] md:top-[510px] lg:top-[530px] xl:top-[499px] xl:right-[151px] xl:left-auto xl:translate-x-0 px-0 sm:px-4 xl:px-0"
        >
          {downloadButtons.map((button, index) => (
            <Link key={index} href={button.href} target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                className="inline-flex items-center gap-2 px-5 py-2 sm:px-4 bg-[#ffffff0d] border border-solid border-[#fffefe1a] hover:bg-[#ffffff1a] transition-colors cursor-pointer h-auto"
              >
                <Image
                  src={button.icon}
                  alt={button.label}
                  width={16}
                  height={16}
                  className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
                />
                <span className="relative w-fit [font-family:'Hitmarker_Text-Regular',Helvetica] font-normal text-[#ffffff] text-sm sm:text-base xl:text-[17.5px] tracking-[0] leading-[20px] sm:leading-[22px] xl:leading-[25.0px] whitespace-nowrap">
                  {button.label}
                </span>
              </Button>
            </Link>
          ))}
        </div>

        {/* Copyright - Responsive positioning */}
        <div className="flex flex-col w-full sm:w-[90%] md:w-[80%] lg:w-[900px] xl:w-[1040px] items-start pt-6 sm:pt-8 xl:pt-[41.04px] pb-0 px-4 xl:px-0 absolute left-1/2 -translate-x-1/2 xl:left-[calc(50.00%_-_520px)] xl:translate-x-0 bottom-4 sm:bottom-6 xl:bottom-[27px] border-t [border-top-style:solid] border-[#fffefe0d]">
          <div
            data-aos="fade-up"
            data-aos-delay="0"
            className="relative self-stretch w-full"
          >
            <p className="w-full [font-family:'Hitmarker_Text-Regular',Helvetica] font-normal text-[#9e9e9e] text-xs sm:text-sm xl:text-base text-center tracking-[0] leading-[18px] sm:leading-[20px] xl:leading-[25.0px]">
              © 2025 Clutched Studio. All rights reserved.
            </p>
          </div>
        </div>

        {/* Left Line - Hidden on mobile, visible from md up */}
        <img
          ref={leftLineRef}
          className="hidden md:block absolute md:top-[420px] lg:top-[440px] xl:top-[450px] left-0 md:w-[300px] lg:w-[450px] xl:w-[619px] h-0.5"
          alt="Line"
          src="/line-2.svg"
        />

        {/* Diagonal stripe pattern overlay - Responsive */}
        <div className="absolute w-full top-0 left-0 h-[80px] sm:h-[100px] xl:h-[118px] overflow-hidden pointer-events-none">
          {/* Diagonal stripes container */}
          <div className="absolute inset-0 flex gap-4 sm:gap-8 md:gap-12 xl:gap-16 items-center justify-center">
            <div
              ref={(el) => (stripsRef.current[0] = el)}
              className="w-[30px] sm:w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.2)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[1] = el)}
              className="w-[30px] sm:w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.2)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[2] = el)}
              className="w-[30px] sm:w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.2)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[3] = el)}
              className="w-[30px] sm:w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.2)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[4] = el)}
              className="w-[30px] sm:w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[5] = el)}
              className="w-[30px] sm:w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[6] = el)}
              className="hidden sm:block w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[7] = el)}
              className="hidden sm:block w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[8] = el)}
              className="hidden md:block w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[9] = el)}
              className="hidden md:block w-[40px] xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[10] = el)}
              className="hidden lg:block xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[11] = el)}
              className="hidden lg:block xl:w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
