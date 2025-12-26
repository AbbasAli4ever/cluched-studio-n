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
    if (navRef.current) gsap.set(navRef.current, { x: -300, opacity: 0 });
    if (buttonsRef.current) gsap.set(buttonsRef.current, { x: 300, opacity: 0 });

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

    // Animate navigation from left
    if (navRef.current) {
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
    }

    // Animate buttons from right
    if (buttonsRef.current) {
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
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <footer className="relative w-full bg-black overflow-hidden">
      <div ref={sectionRef} className="relative w-full h-[684px] overflow-hidden">
        <img
          className="absolute top-[calc(50.00%_-_178px)] left-[calc(50.00%_-_430px)] w-[860px] h-[483px] object-cover"
          alt="Clutched"
          src="/clutched1.gif"
        />

        <img
          ref={rightLineRef}
          className="absolute top-[450px] right-0 w-[618px] h-0.5"
          alt="Line"
          src="/line-1.svg"
        />

        <nav ref={navRef} className="inline-flex items-center gap-[37px] absolute top-[504px] left-[151px]">
          {navigationLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="relative w-fit mt-[-1.00px] [font-family:'Hitmarker_Text-Regular',Helvetica] font-normal text-[#9e9e9e] text-xl tracking-[0] leading-[30.0px] whitespace-nowrap hover:text-white transition-colors cursor-pointer"
             style={{
            fontFamily: "'Hitmarker Condensed', sans-serif",
            fontWeight: 400,
          }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div ref={buttonsRef} className="inline-flex items-start gap-5 absolute top-[499px] right-[151px]">
          {downloadButtons.map((button, index) => (
            <Link key={index} href={button.href} target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#ffffff0d] border border-solid border-[#fffefe1a] hover:bg-[#ffffff1a] transition-colors cursor-pointer h-auto"
              >
                <Image
                  src={button.icon}
                  alt={button.label}
                  width={16}
                  height={16}
                  className="w-5 h-5 object-contain"
                />
                <span className="relative w-fit [font-family:'Hitmarker_Text-Regular',Helvetica] font-normal text-[#ffffff] text-[17.5px] tracking-[0] leading-[25.0px] whitespace-nowrap">
                  {button.label}
                </span>
              </Button>
            </Link>
          ))}
        </div>

        <div className="flex flex-col w-[1040px] h-[66px] items-start pt-[41.04px] pb-0 px-0 absolute left-[calc(50.00%_-_520px)] bottom-[27px] border-t [border-top-style:solid] border-[#fffefe0d]">
          <div data-aos="fade-up"
          data-aos-delay="0" className="relative self-stretch w-full h-[25.02px]">
            <p className="absolute -top-px left-[calc(50.00%_-_181px)] w-[363px] [font-family:'Hitmarker_Text-Regular',Helvetica] font-normal text-[#9e9e9e] text-base text-center tracking-[0] leading-[25.0px]">
              © 2025 Clutched Studio. All rights reserved.
            </p>
          </div>
        </div>

        <img
          ref={leftLineRef}
          className="absolute top-[450px] left-0 w-[619px] h-0.5"
          alt="Line"
          src="/line-2.svg"
        />

        {/* Diagonal stripe pattern overlay */}
        <div className="absolute w-full top-0 left-0 h-[118px] overflow-hidden pointer-events-none">
          {/* Diagonal stripes container */}
          <div className="absolute inset-0 flex gap-16 items-center justify-center">
            <div
              ref={(el) => (stripsRef.current[0] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.2)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[1] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.2)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[2] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.2)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[3] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.2)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[4] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[5] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[6] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[7] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[8] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[9] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[10] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
            <div
              ref={(el) => (stripsRef.current[11] = el)}
              className="w-[55px] h-full bg-[rgba(147,243,19,0.1)] skew-x-[25deg]"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
