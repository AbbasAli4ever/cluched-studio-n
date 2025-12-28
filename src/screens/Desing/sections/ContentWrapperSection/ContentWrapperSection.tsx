"use client";
import { useEffect, useRef } from "react";
import { SolidButton2 } from "@/components/SolidButton2";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const imageColumns = [
  {
    opacity: "opacity-50",
    images: [
      { src: "/rectangle-25-2.png", alt: "Rectangle" },
      { src: "/rectangle-23.png", alt: "Rectangle" },
      { src: "/rectangle-22-2.png", alt: "Rectangle" },
      { src: "/rectangle-25.png", alt: "Rectangle" },
    ],
  },
  {
    opacity: "opacity-50",
    images: [
      { src: "/rectangle-23.png", alt: "Rectangle" },
      { src: "/rectangle-26.png", alt: "Rectangle" },
      { src: "/rectangle-23.png", alt: "Rectangle" },
      { src: "/rectangle-26.png", alt: "Rectangle" },
    ],
  },
  {
    opacity: "opacity-50",
    images: [
      { src: "/rectangle-22-2.png", alt: "Rectangle" },
      { src: "/rectangle-23-2.png", alt: "Rectangle" },
      { src: "/rectangle-25-2.png", alt: "Rectangle" },
    ],
  },
];

export const ContentWrapperSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const column1Ref = useRef<HTMLDivElement>(null);
  const column2Ref = useRef<HTMLDivElement>(null);
  const column3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !column1Ref.current || !column2Ref.current || !column3Ref.current) return;

    const ctx = gsap.context(() => {
      // For a 12-degree rotation, columns slide diagonally along their rotated axis
      // When rotated 12° clockwise, sliding "up" means moving up-left, sliding "down" means moving down-right
      const columns = [
        { ref: column1Ref.current, yStart: 300, xStart: -63 }, // slides up-left along 12° angle
        { ref: column2Ref.current, yStart: -400, xStart: 84 }, // slides down-right along 12° angle
        { ref: column3Ref.current, yStart: 300, xStart: -63 }, // slides up-left along 12° angle
      ];

      columns.forEach((col, index) => {
        gsap.fromTo(
          col.ref,
          {
            x: col.xStart,
            y: col.yStart,
            opacity: 0
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            delay: index * 0.1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 30%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[600px] sm:h-[700px] md:h-[750px] lg:h-[800px] xl:h-[824px] overflow-hidden bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)]"
    >
      {/* Background Image Columns - Lower opacity on mobile */}
      <div className="flex absolute -right-[150px] sm:-right-[180px] md:-right-[200px] lg:-right-[250px] xl:-right-[300px] -top-[60px] sm:-top-[70px] md:-top-[80px] lg:-top-[90px] xl:-top-[100px] h-full gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 opacity-20 md:opacity-100">
        {imageColumns.map((column, columnIndex) => {
          const ref = columnIndex === 0 ? column1Ref : columnIndex === 1 ? column2Ref : column3Ref;
          return (
            <div
              key={`column-${columnIndex}`}
              ref={ref}
              className={`flex flex-col items-start gap-2 sm:gap-3 md:gap-4 rotate-12 will-change-transform`}
            >
              {column.images.map((image, imageIndex) => (
                <img
                  key={`image-${columnIndex}-${imageIndex}`}
                  className="w-[140px] h-[200px] sm:w-[180px] sm:h-[240px] md:w-[220px] md:h-[300px] lg:w-[260px] lg:h-[350px] xl:w-[300px] xl:h-[400px] object-cover rounded-lg"
                  style={{ opacity: 0.5 }}
                  alt={image.alt}
                  src={image.src}
                />
              ))}
            </div>
          );
        })}
      </div>

      {/* Content Section - Responsive positioning and sizing */}
      <div className="w-full max-w-[392px] absolute top-[80px] left-4 right-4 mx-auto sm:mx-0 sm:top-[120px] sm:left-8 md:top-[180px] md:left-12 lg:top-[220px] lg:left-24 xl:top-[250px] xl:left-[200px] flex flex-col gap-3 sm:gap-4 overflow-hidden px-4 sm:px-0" >

        <h2 className="w-full text-[32px] sm:text-[40px] md:text-[48px] lg:text-[52px] xl:text-[56px] text-[#ffffff] font-bold leading-tight sm:leading-[44px] md:leading-[52px] lg:leading-[58px] xl:leading-[62.8px] tracking-[0] text-start"  style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}
          data-aos="slide-down" data-aos-delay="0">
              Your Next<br/>


         <span className="text-[#d4f469]">
              Adventure <br/>
            </span>
            Starts Here
            </h2>
           <div className="overflow-hidden">
        <h5 data-aos="slide-up" data-aos-delay="0" className="w-full max-w-[392px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] min-h-12 sm:min-h-14 md:h-16 [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-transparent text-base sm:text-lg md:text-xl tracking-[0] leading-6 sm:leading-7 md:leading-8">
          Thousands of worlds. Endless challenges. One place to play them all.
        </h5>
        </div>
        <div className="inline-flex items-center" data-aos="fade-up-right" data-aos-delay="0">
        <SolidButton2 text="START PLAYING" href="https://play.google.com/store/apps/details?id=com.SwiftNine.ProjectDellingr"/>
      </div>
      </div>


    </section>
  );
};
