import React, { useEffect, useMemo, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { gsap } from "gsap";

interface ImageCardProps {
  id?: string;
  width?: string;
  height?: string;
  backgroundImage: string;
  title: string;
  description: string;
  className?: string;
  isActive?: boolean;
}

export const ImageCard: React.FC<ImageCardProps> = ({
  id,
  width = '100%',
  height = '451px',
  backgroundImage,
  title,
  description,
  className = '',
  isActive = true,
}) => {
  // Clip path configuration variables (fixed pixel values)
  const clipConfig = {
    cornerSize: 5,      // Size of the inverted corners in pixels
    verticalOffset: 0.5, // Vertical offset for corner curves in pixels
    radiusY: 5.5,       // Y radius of the corner arc in pixels
  };

  // Parse dimensions to get numeric values
  const containerWidth = typeof width === 'string' ? parseFloat(width) : width;
  const containerHeight = typeof height === 'string' ? parseFloat(height) : height;

  // Text sizes based on active/inactive state
  const titleSize = isActive ? 32 : 18;
  const titleLineHeight = isActive ? 1 :1;
  const descriptionSize = isActive ? 16 : 10;
  const descriptionLineHeight = isActive ? 1.2 : 1;
  const contentPadding = isActive ? 32 : 16;
  const titleMarginBottom = isActive ? 16 : 8;

  // Shadow overlay configuration (customizable)


  // Refs for text elements to animate
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Animate text sizes when isActive changes
  useEffect(() => {
    if (titleRef.current && descriptionRef.current && contentRef.current) {
      gsap.to(titleRef.current, {
        fontSize: titleSize,
        lineHeight: titleLineHeight,
        marginBottom: titleMarginBottom,
        duration: 1.5,
        ease: "power2.inOut",
      });

      gsap.to(descriptionRef.current, {
        fontSize: descriptionSize,
        lineHeight: descriptionLineHeight,
        duration: 1.5,
        ease: "power2.inOut",
      });

      gsap.to(contentRef.current, {
        padding: contentPadding,
        duration: 1.5,
        ease: "power2.inOut",
      });
    }
  }, [isActive, titleSize, titleLineHeight, descriptionSize, descriptionLineHeight, contentPadding, titleMarginBottom]);

  // Convert fixed pixel values to percentages for SVG path
  const { cornerSize, verticalOffset, radiusY } = clipConfig;
  const cornerSizePercent = cornerSize / containerWidth;
  const verticalOffsetPercent = verticalOffset / containerHeight;
  const radiusYPercent = radiusY / containerHeight;

  // Calculate path coordinates
  const remaining = 1 - cornerSizePercent;
  const topOffset = -verticalOffsetPercent;
  const bottomOffset = 1 + verticalOffsetPercent;
  const topEdge = radiusYPercent;
  const bottomEdge = 1 - radiusYPercent;

  // Generate the clip path with fixed pixel-based values
  const clipPathData = `M0,0H${remaining}A0,0,0,0,1,${remaining},0V${topOffset}A${cornerSizePercent},${radiusYPercent},0,0,0,1,${topEdge}H1A0,0,0,0,1,1,${topEdge}V${bottomEdge}A0,0,0,0,1,1,${bottomEdge}H1A${cornerSizePercent},${radiusYPercent},0,0,0,${remaining},${bottomOffset}V1A0,0,0,0,1,${remaining},1H${cornerSizePercent}A0,0,0,0,1,${cornerSizePercent},1V${bottomOffset}A${cornerSizePercent},${radiusYPercent},0,0,0,0,${bottomEdge}H0A0,0,0,0,1,0,${bottomEdge}V${topEdge}A0,0,0,0,1,0,${topEdge}H0A${cornerSizePercent},${radiusYPercent},0,0,0,${cornerSizePercent},${topOffset}V0A0,0,0,0,1,${cornerSizePercent},0`;

  // Deterministic ID so SSR and CSR clip paths stay in sync
  const clipPathId = useMemo(() => {
    const safeId = (id ?? title).trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-") || "clip";
    return `inverted-clip-${safeId}`;
  }, [id, title]);

  // Refs for GSAP animations
  const borderRef = useRef<HTMLDivElement>(null);

  // Hover animation handlers
  const handleMouseEnter = () => {
    if (borderRef.current) {
      gsap.to(borderRef.current, {
        background: 'linear-gradient(180deg, rgba(181, 148, 95, 0.6) 0%, rgba(255, 255, 255, 1) 100%)',
        duration: 0.5,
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
        className={`relative ${className}`}
        style={{
          width,
          height,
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
            width: '100%',
            height: '100%',
          }}
        >
          <Card
            className="relative w-full h-full border-0 bg-transparent"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              clipPath: `url(#${clipPathId})`,
            }}
          >
            {/* Black gradient overlay for text visibility */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8) 20%, rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0) 100%)'
              }}
            />

            <CardContent ref={contentRef} className="flex flex-col items-start justify-end h-full relative z-10" style={{ padding: `${contentPadding}px` }}>
              <h3
                ref={titleRef}
                className="relative w-fit [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-white tracking-[0]"
                style={{
                  fontFamily: "'Hitmarker Condensed Bold', sans-serif",
                  fontWeight: 700,
                  fontSize: `${titleSize}px`,
                  lineHeight: `${titleLineHeight}px`,
                  marginBottom: `${titleMarginBottom}px`,
                }}
              >
                {title}
              </h3>

              <p
                ref={descriptionRef}
                className="relative bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(255,255,255,0.8)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-medium tracking-[0]"
                style={{
                  fontSize: `${descriptionSize}px`,
                  lineHeight: `${descriptionLineHeight}px`,
                }}
              >
                {description}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};
