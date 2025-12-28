import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface StyledCardProps {
  width?: string;
  height?: string;
  image?: string;
  className?: string;
  children?: React.ReactNode;
}

export const StyledCard: React.FC<StyledCardProps> = ({
  width = '100%',
  height = '100%',
  image,
  className = '',
  children,
}) => {
  return (
    <Card
      className={`relative overflow-visible bg-transparent border-0 ${className}`}
      style={{ width, height }}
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
            {image && (
              <img
                className="absolute inset-0 w-full h-full object-cover z-[3]"
                alt=""
                src={image}
              />
            )}
          </div>
        </div>

        {/* Decorative vertical vector line on the right - follows the diagonal cut */}
        <div
          className="absolute -top-[3px] -right-[10px] w-[102px] pointer-events-none z-10"
          style={{ height }}
        >
          {/* Mobile version - longer diagonal */}
          <svg
            className="absolute top-1 -right-1 sm:right-0 w-full h-full xl:hidden"
            viewBox="0 0 105 408"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="vectorGradientMobile" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#EBF3D2" />
                <stop offset="100%" stopColor="#C1F611" />
              </linearGradient>
            </defs>
            <path
              d="M -8 0 L -7 0.5 L 100 110 L 100 558 L 99 558 L 99 110.5 L -8 1 Z"
              fill="url(#vectorGradientMobile)"
            />
          </svg>
          {/* Desktop version - original diagonal */}
          <svg
            className="absolute top-0 right-0 w-full h-full hidden xl:block"
            viewBox="0 0 105 408"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="vectorGradientDesktop" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#EBF3D2" />
                <stop offset="100%" stopColor="#C1F611" />
              </linearGradient>
            </defs>
            <path
              d="M 0 0 L 1 0.5 L 100 100 L 100 558 L 99 558 L 99 100.5 L 0 1 Z"
              fill="url(#vectorGradientDesktop)"
            />
          </svg>
        </div>

        {/* Gradient Background - Separate layer */}
      

        {/* Content Container - Above gradient */}
        {children && (
          <div
            className="absolute overflow-hidden left-[1px] bottom-[1px] flex flex-col items-start justify-end w-[calc(100%-2px)] h-[449px] pb-[28.44px] px-[28.44px] z-[6]"
          >
            {children}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
