import React, { useMemo, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { gsap } from "gsap";

interface BorderedCardProps {
  id: string;
  icon: string;
  title: string;
  divider: string;
  description: string;
  backgroundImage: string;
}

export const BorderedCard: React.FC<BorderedCardProps> = ({
  id,
  icon,
  title,
  divider,
  description,
  backgroundImage,
}) => {
  // Clip path configuration variables
  const clipConfig = {
    cornerSize: 0.06,     // Size of the inverted corners (0.1 = 10% of width/height)
    verticalOffset: 0.01, // Vertical offset for corner curves
    radiusY: 0.040,     // Y radius of the corner arc
  };

  // Calculate path coordinates based on corner size
  const { cornerSize, verticalOffset, radiusY } = clipConfig;
  const remaining = 1 - cornerSize;
  const topOffset = -verticalOffset;
  const bottomOffset = 1 + verticalOffset;
  const topEdge = radiusY;
  const bottomEdge = 1 - radiusY;

  // Generate the clip path with configurable corner size
  const clipPathData = `M0,0H${remaining}A0,0,0,0,1,${remaining},0V${topOffset}A${cornerSize},${radiusY},0,0,0,1,${topEdge}H1A0,0,0,0,1,1,${topEdge}V${bottomEdge}A0,0,0,0,1,1,${bottomEdge}H1A${cornerSize},${radiusY},0,0,0,${remaining},${bottomOffset}V1A0,0,0,0,1,${remaining},1H${cornerSize}A0,0,0,0,1,${cornerSize},1V${bottomOffset}A${cornerSize},${radiusY},0,0,0,0,${bottomEdge}H0A0,0,0,0,1,0,${bottomEdge}V${topEdge}A0,0,0,0,1,0,${topEdge}H0A${cornerSize},${radiusY},0,0,0,${cornerSize},${topOffset}V0A0,0,0,0,1,${cornerSize},0`;

  // Deterministic ID so SSR and CSR clip paths stay in sync
  const clipPathId = useMemo(() => {
    const safeId = id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-") || "clip";
    return `inverted-clip-${safeId}`;
  }, [id]);

  // Refs for GSAP animations
  const borderRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Hover animation handlers
  const handleMouseEnter = () => {
    if (borderRef.current) {
      gsap.to(borderRef.current, {
        background: 'linear-gradient(180deg, rgba(181, 148, 95, 0.6) 0%, rgba(255, 255, 255, 1) 100%)',
        duration: 0.5,
        ease: 'power2.out',
      });
    }
    if (iconRef.current) {
      gsap.to(iconRef.current, {
        rotation: 15,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
    if (titleRef.current) {
      gsap.to(titleRef.current, {
        color: '#000000',
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const handleMouseLeave = () => {
    if (borderRef.current) {
      gsap.to(borderRef.current, {
        background: 'linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(181, 148, 95, 0.6) 100%)',
        duration: 0.5,
        ease: 'power2.out',
      });
    }
    if (iconRef.current) {
      gsap.to(iconRef.current, {
        rotation: 0,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
    if (titleRef.current) {
      gsap.to(titleRef.current, {
        opacity: 0.58,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  return (
    <>
      {/* SVG Clip Path Definition */}
      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', position: 'absolute' }} width="0" height="0">
        <defs>
          <clipPath id={clipPathId} clipPathUnits="objectBoundingBox">
            <path d={clipPathData} />
          </clipPath>
        </defs>
      </svg>

      <div
        ref={borderRef}
        className="relative"
        style={{
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(181, 148, 95, 0.6) 100%)',
          clipPath: `url(#${clipPathId})`,
          padding: '2px',
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div
          style={{
            background: 'black',
            clipPath: `url(#${clipPathId})`,
            padding: '5px',
          }}
        >
          <Card
            className="relative w-full h-[451px] border-0 bg-transparent"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              clipPath: `url(#${clipPathId})`,
            }}
          >
          <CardContent className="flex flex-col items-center gap-6 absolute top-[calc(50%-156px)] left-8 right-8">
            <div
              ref={iconRef}
              className="relative w-[100px] h-[100px] bg-[100%_100%]"
              style={{ backgroundImage: `url(${icon})` }}
            />

            <h3
              ref={titleRef}
              className="relative w-fit opacity-[0.58] [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-black text-[32px] text-center tracking-[0] leading-8 whitespace-pre-line"
              style={{
                fontFamily: "'Hitmarker Condensed Bold', sans-serif",
                fontWeight: 700,
              }}
            >
              {title}
            </h3>

            <img
              className="relative w-12 h-[14.13px]"
              alt="Divider"
              src={divider}
            />

            <p className="relative bg-[linear-gradient(180deg,rgba(0,0,0,1)_0%,rgba(72,55,0,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] opacity-50 [font-family:'Inter',Helvetica] font-medium text-base text-center tracking-[0] leading-[20.8px]">
              {description}
            </p>
          </CardContent>
        </Card>
        </div>
      </div>
    </>
  );
};
