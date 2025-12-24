import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SolidButtonProps {
  icon?: string;
  text: string;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export const SolidButton: React.FC<SolidButtonProps> = ({
  icon,
  text,
  onClick,
  href,
  className = "",
}) => {
  return (
    <div className={`relative w-56 sm:w-64 h-[60px] sm:h-[63px] ${className}`}>
      {/* Top-left corner border */}
      <svg
        className="absolute -top-2 -left-1"
        width="80"
        height="60"
        viewBox="0 0 80 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="topLeftGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(193, 246, 17, 1)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
          </linearGradient>
        </defs>
        <path
          d="M 18 2 L 0 60 M 18 2 L 77 2"
          stroke="url(#topLeftGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom-right corner border */}
      <svg
        className="absolute -bottom-2 -right-1"
        width="80"
        height="60"
        viewBox="0 0 80 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bottomRightGradient" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(193, 246, 17, 1)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
          </linearGradient>
        </defs>
        <path
          d="M 0 58 L 63 58 M 63 58 L 78 2"
          stroke="url(#bottomRightGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Button wrapper with gradient border */}
      <div
        className="w-full h-full p-[2px]"
        style={{
          background: 'linear-gradient(135deg, rgba(235, 243, 210, 1) 10%, #C1F611 50%)',
          clipPath: 'polygon(7% 0%, 100% 0%, 93% 100%, 0% 100%)'
        }}
      >
        {href ? (
          <Link
            href={href}
            className="w-full h-full flex items-center justify-center gap-2"
            style={{
              background: 'radial-gradient(50% 50% at 50% 50%, #98CD00 0%, #B6F500 100%)',
              clipPath: 'polygon(7% 0%, 100% 0%, 93% 100%, 0% 100%)'
            }}
          >
            {icon && (
              <Image
                src={icon}
                alt="Button Icon"
                width={20}
                height={20}
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
            )}
            <span className="font-[Hitmarker_Condensed-Regular] font-normal text-base sm:text-xl text-transparent bg-clip-text bg-gradient-to-b from-black to-[#0E0E0E]" style={{
              fontFamily: "'Hitmarker Condensed', sans-serif",
              fontWeight: 400,
            }}>
              {text}
            </span>
          </Link>
        ) : (
          <button
            onClick={onClick}
            className="w-full h-full flex items-center justify-center gap-2"
            style={{
              background: 'radial-gradient(50% 50% at 50% 50%, #98CD00 0%, #B6F500 100%)',
              clipPath: 'polygon(7% 0%, 100% 0%, 93% 100%, 0% 100%)'
            }}
          >
            {icon && (
              <Image
                src={icon}
                alt="Button Icon"
                width={20}
                height={20}
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
            )}
            <span className="font-[Hitmarker_Condensed-Regular] font-normal text-base sm:text-xl text-transparent bg-clip-text bg-gradient-to-b from-black to-[#0E0E0E]" style={{
              fontFamily: "'Hitmarker Condensed', sans-serif",
              fontWeight: 400,
            }}>
              {text}
            </span>
          </button>
        )}
      </div>
    </div>
  );
};
