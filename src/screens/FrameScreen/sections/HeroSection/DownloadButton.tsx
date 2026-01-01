import React, { useRef, useEffect } from "react";
import { FaApple } from "react-icons/fa";
import { BiLogoPlayStore } from "react-icons/bi";
import { gsap } from "gsap";
import { Button } from "../../../../components/ui/button";

export const AppleIconWrapper = React.forwardRef<HTMLSpanElement>((_props, ref) => (
  <span ref={ref} style={{ display: 'inline-flex', width: '30px', height: '30px', color: 'inherit' }}>
    {/* @ts-ignore - react-icons type issue */}
    <FaApple style={{ width: '100%', height: '100%', color: 'inherit' }} />
  </span>
));

export const PlayStoreIconWrapper = React.forwardRef<HTMLSpanElement>((_props, ref) => (
  <span ref={ref} style={{ display: 'inline-flex', width: '30px', height: '30px', color: 'inherit' }}>
    {/* @ts-ignore - react-icons type issue */}
    <BiLogoPlayStore style={{ width: '100%', height: '100%', color: 'inherit' }} />
  </span>
));

interface DownloadButtonProps {
  platform: string;
  icon: React.ReactNode;
  variant?: "default" | "outline";
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  platform,
  icon,
  variant = "default",
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const handRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!buttonRef.current) return;

    const button = buttonRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;
    const iconElement = iconRef.current;
    const handElement = handRef.current;

    const handleMouseEnter = () => {
      if (variant === "default") {
        // Slide white background to left (width becomes 0)
        gsap.to(bg, {
          width: 0,
          duration: 0.4,
          ease: "power2.out",
        });
        // Change text color to white
        gsap.to(content, {
          color: "#ffffff",
          duration: 0.4,
          ease: "power2.out",
        });
        // Tilt icon anticlockwise
        gsap.to(iconElement, {
          rotation: -15,
          duration: 0.4,
          ease: "power2.out",
        });
        // Animate hand image
        gsap.to(handElement, {
          opacity: 1,
          scale: 1,
          rotation: -25,
          duration: 0.4,
          ease: "power2.out",
        });
      } else {
        // Outline variant: expand white background from 0 to 100%
        gsap.to(bg, {
          width: "100%",
          duration: 0.4,
          ease: "power2.out",
        });
        // Change text color to black
        gsap.to(content, {
          color: "#000000",
          duration: 0.4,
          ease: "power2.out",
        });
        // Change icon color to #3498eb
        gsap.to(iconElement, {
          color: "#3498db",
          duration: 0.4,
          ease: "power2.out",
        });
        // Tilt icon clockwise
        gsap.to(iconElement, {
          rotation: -15,
          duration: 0.4,
          ease: "power2.out",
        });
        // Animate hand image
        gsap.to(handElement, {
          opacity: 1,
          scale: 1,
          rotation: -12,
          duration: 0.4,
          ease: "power2.out",
        });
      }
    };

    const handleMouseLeave = () => {
      if (variant === "default") {
        // Slide white background back
        gsap.to(bg, {
          width: "100%",
          duration: 0.4,
          ease: "power2.out",
        });
        // Change text color back to black
        gsap.to(content, {
          color: "#000000",
          duration: 0.4,
          ease: "power2.out",
        });
        // Reset icon rotation
        gsap.to(iconElement, {
          rotation: 0,
          duration: 0.4,
          ease: "power2.out",
        });
        // Reset hand image
        gsap.to(handElement, {
          opacity: 0,
          scale: 0.5,
          rotation: 0,
          duration: 0.4,
          ease: "power2.out",
        });
      } else {
        // Outline variant: shrink white background back to 0
        gsap.to(bg, {
          width: 0,
          duration: 0.4,
          ease: "power2.out",
        });
        // Change text color back to white
        gsap.to(content, {
          color: "#ffffff",
          duration: 0.4,
          ease: "power2.out",
        });
        // Reset icon color to white
        gsap.to(iconElement, {
          color: "#ffffff",
          duration: 0.4,
          ease: "power2.out",
        });
        // Reset icon rotation
        gsap.to(iconElement, {
          rotation: 0,
          duration: 0.4,
          ease: "power2.out",
        });
        // Reset hand image
        gsap.to(handElement, {
          opacity: 0,
          scale: 0.5,
          rotation: 0,
          duration: 0.4,
          ease: "power2.out",
        });
      }
    };

    button.addEventListener("mouseenter", handleMouseEnter);
    button.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      button.removeEventListener("mouseenter", handleMouseEnter);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [variant]);

  return (
    <Button
      ref={buttonRef}
      variant={variant}
      style={{ backgroundColor: variant === "default" ? "#000000" : "transparent" }}
      className={`relative inline-flex items-center justify-center gap-2 w-full sm:w-auto px-3.5 py-[7px] h-[50px] rounded-lg overflow-visible border-2 border-white ${
        variant === "default"
          ? "text-graysblack"
          : "text-white"
      }`}
    >
      <div
        ref={bgRef}
        className="absolute inset-0 bg-white rounded-sm"
        style={{ width: variant === "default" ? "100%" : "0" }}
      />
      <div ref={contentRef} className="relative flex items-center gap-2 z-10">
        {React.isValidElement(icon) ? React.cloneElement(icon, { ref: iconRef } as any) : icon}
        <div className="inline-flex flex-col items-start">
          <div className="text-xs opacity-70 leading-4 font-normal [font-family:'Inter',Helvetica]">
            Download on the
          </div>
          <div className="text-base font-semibold leading-5 [font-family:'Inter',Helvetica]">
            {platform}
          </div>
        </div>
      </div>
      {variant === "default" && (
        <div className="absolute -bottom-4 -right-4 z-20">
          <img
            ref={handRef}
            src="/multihop/BHand.svg"
            alt="Hand pointing"
            style={{
              width: '48px',
              height: '48px',
              opacity: 0,
              transform: 'scale(0.5)',
            }}
          />
        </div>
      )}
      {variant === "outline" && (
        <div className="absolute -bottom-4 -right-4 z-20">
          <img
            ref={handRef}
            src="/multihop/WHand.svg"
            alt="Hand pointing"
            style={{
              width: '48px',
              height: '48px',
              opacity: 0,
              transform: 'scale(0.5)',
            }}
          />
        </div>
      )}
    </Button>
  );
};
