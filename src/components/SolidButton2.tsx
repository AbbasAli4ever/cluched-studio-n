import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SolidButton2Props {
  icon?: string;
  text: string;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export const SolidButton2: React.FC<SolidButton2Props> = ({
  icon,
  text,
  onClick,
  href,
  className = "",
}) => {
  return (
    <div className={`relative w-56 sm:w-60 h-[60px] sm:h-[63px] ${className}`}>
    

      {/* Button wrapper with gradient border */}
      <div
        className="w-full h-full p-[2px]"
        style={{
          background: 'linear-gradient(135deg, rgba(235, 243, 210, 1) 10%, #C1F611 50%)',
          clipPath: 'polygon(0% 0%, 100% 0%, 93% 100%, 0% 100%)'
        }}
      >
        {href ? (
          <Link
            href={href}
            className="w-full h-full flex items-center justify-center gap-2"
            style={{
              background: 'radial-gradient(50% 50% at 50% 50%, #98CD00 0%, #B6F500 100%)',
              clipPath: 'polygon(0% 0%, 100% 0%, 93% 100%, 0% 100%)'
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
              clipPath: 'polygon(0% 0%, 100% 0%, 93% 100%, 0% 100%)'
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
