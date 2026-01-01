import React, { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface MobileImageCardProps {
  backgroundImage: string;
  title: string;
  description: string;
  className?: string;
}

export const MobileImageCard: React.FC<MobileImageCardProps> = ({
  backgroundImage,
  title,
  description,
  className = "",
}) => {
  // Match the bordered treatment used in BorderedCard (static on mobile)
  const clipConfig = {
    cornerSize: 0.06,
    verticalOffset: 0.01,
    radiusY: 0.04,
  };

  const { cornerSize, verticalOffset, radiusY } = clipConfig;
  const remaining = 1 - cornerSize;
  const topOffset = -verticalOffset;
  const bottomOffset = 1 + verticalOffset;
  const topEdge = radiusY;
  const bottomEdge = 1 - radiusY;

  const clipPathData = `M0,0H${remaining}A0,0,0,0,1,${remaining},0V${topOffset}A${cornerSize},${radiusY},0,0,0,1,${topEdge}H1A0,0,0,0,1,1,${topEdge}V${bottomEdge}A0,0,0,0,1,1,${bottomEdge}H1A${cornerSize},${radiusY},0,0,0,${remaining},${bottomOffset}V1A0,0,0,0,1,${remaining},1H${cornerSize}A0,0,0,0,1,${cornerSize},1V${bottomOffset}A${cornerSize},${radiusY},0,0,0,0,${bottomEdge}H0A0,0,0,0,1,0,${bottomEdge}V${topEdge}A0,0,0,0,1,0,${topEdge}H0A${cornerSize},${radiusY},0,0,0,${cornerSize},${topOffset}V0A0,0,0,0,1,${cornerSize},0`;

  const clipPathId = useMemo(() => {
    const safeId = title.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-") || "clip";
    return `mobile-bordered-clip-${safeId}`;
  }, [title]);

  return (
    <>
      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "block", position: "absolute" }} width="0" height="0">
        <defs>
          <clipPath id={clipPathId} clipPathUnits="objectBoundingBox">
            <path d={clipPathData} />
          </clipPath>
        </defs>
      </svg>

      <div
        className={`relative flex-shrink-0 ${className}`}
        style={{
          width: "320px",
          height: "480px",
          background: "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(181, 148, 95, 0.6) 100%)",
          clipPath: `url(#${clipPathId})`,
          padding: "2px",
        }}
      >
        <div
          style={{
            background: "black",
            clipPath: `url(#${clipPathId})`,
            padding: "5px",
            width: "100%",
            height: "100%",
          }}
        >
          <Card
            className="relative w-full h-full border-0 bg-transparent overflow-hidden"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundPosition: "center",
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              clipPath: `url(#${clipPathId})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

            <CardContent className="relative flex h-full flex-col justify-end gap-2 p-4">
              <h3 className="[font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-white text-2xl leading-7"
               style={{
            fontFamily: "'Hitmarker Condensed Bold', sans-serif",
            fontWeight: 700,
          }}>
                {title}
              </h3>
              <p className="text-sm leading-5 text-white [font-family:'Inter',Helvetica] font-medium">
                {description}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};
