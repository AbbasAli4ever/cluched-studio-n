"use client";
import { useEffect, useRef } from "react";
import { Button } from "../../../../components/ui/button";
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
              start: "top 80%",
              end: "top 20%",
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
      className="relative w-full h-[824px] overflow-hidden bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)]"
    >
      <div className="absolute -right-[300px] -top-[100px] h-full flex gap-6 px-12">
        {imageColumns.map((column, columnIndex) => {
          const ref = columnIndex === 0 ? column1Ref : columnIndex === 1 ? column2Ref : column3Ref;
          return (
            <div
              key={`column-${columnIndex}`}
              ref={ref}
              className={`flex flex-col items-start gap-4 ${column.opacity} rotate-12 will-change-transform`}
            >
              {column.images.map((image, imageIndex) => (
                <img
                  key={`image-${columnIndex}-${imageIndex}`}
                  className="w-[300px] h-[400px] object-cover rounded-lg opacity-50"
                  alt={image.alt}
                  src={image.src}
                />
              ))}
            </div>
          );
        })}
      </div>

      <div className="w-[392px] absolute top-[250px] left-[200px] h-16 flex flex-col gap-4">
        <h2 className="w-full text-[56px] text-[#ffffff] font-bold leading-[62.8px] tracking-[0] text-start "  style={{
            fontFamily: "'Hitmarker Normal', sans-serif",
            fontWeight: 700,
          }}>
              Your Next<br/>
            
        
         <span className="text-[#d4f469]">
              Adventure <br/>
            </span>
            Starts Here
            </h2>
        <h5 className="w-[392px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] h-16 [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-transparent text-xl tracking-[0] leading-8">
          Thousands of worlds. Endless challenges. One place to play them all.
        </h5>
        <div className="inline-flex items-center">
        <Button className="relative w-[241px] h-[60px] bg-[url(/frame-9.svg)] bg-[100%_100%] hover:opacity-90 transition-opacity">
          <span className="text-xl leading-[18px] [font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-[#031400] text-center tracking-[0] whitespace-nowrap">
            START PLAYING
          </span>
        </Button>
      </div>
      </div>

      
    </section>
  );
};
