import { AppleIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";

export const HeroSection = (): JSX.Element => {
  const downloadButtons = [
    {
      icon: <AppleIcon className="w-8 h-8" />,
      label: "Download on the",
      store: "App Store",
      bgClass: "bg-white",
      textClass: "text-graysblack",
      borderClass: "border-white",
    },
    {
      icon: (
        <img
          className="w-8 h-8"
          alt="Mage playstore"
          src="/multihop/mage-playstore.svg"
        />
      ),
      label: "Download on the",
      store: "Google Play",
      bgClass: "bg-transparent",
      textClass: "text-grayswhite",
      borderClass: "border-white",
    },
  ];

  return (
    <section className="relative w-full h-[1024px] bg-white overflow-hidden">
      <div className="absolute inset-0 flex">
        <div className="relative w-full h-full">
          <img
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[1440px] h-[1024px] object-cover"
            alt="Background"
            src="/multihop/image-4.png"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(270deg,rgba(0,0,0,0)_1%,rgba(0,0,0,0.85)_64%,rgba(0,0,0,1)_100%)]" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <header className="flex justify-center pt-[29px] pb-8">
          <img
            className="w-56 h-[60px]"
            alt="Logo"
            src="/multihop/freepik--img1-i-need-just-multihop-remove-adventure-from-he--394.png"
          />
        </header>

        <div className="flex-1 flex flex-col justify-center px-[100px] max-w-[673px]">
          <h1 className="mb-6">
            <span className="block [font-family:'Inter',Helvetica] font-bold text-white text-[64px] tracking-[-2px] leading-[72px]">
              Run Through <span className="text-[#ffd700]">Worlds</span>
            </span>
            <span className="block [font-family:'Inter',Helvetica] font-bold text-white text-[64px] tracking-[-2px] leading-[72px]">
              Outrun Your Fate
            </span>
          </h1>

          <p className="mb-[32px] w-[573px] opacity-80 [font-family:'Inter',Helvetica] font-medium text-white text-base tracking-[-0.50px] leading-6">
            Step into a multiverse that never stops. From crumbling kingdoms to
            glowing neon cities, from surreal dreamscapes to shadowed forests,
            every world is alive, dangerous, and full of secrets
          </p>

          <div className="flex items-center gap-4">
            {downloadButtons.map((button, index) => (
              <Button
                key={index}
                variant="outline"
                className={`inline-flex items-center justify-center gap-2 px-3.5 py-[7px] h-[50px] rounded-lg border border-solid ${button.borderClass} ${button.bgClass} hover:opacity-90 transition-opacity`}
              >
                {button.icon}
                <div className="inline-flex flex-col items-start">
                  <div
                    className={`opacity-70 [font-family:'Inter',Helvetica] font-normal ${button.textClass} text-xs tracking-[0] leading-4`}
                  >
                    {button.label}
                  </div>
                  <div
                    className={`font-semibold ${button.textClass} text-base tracking-[0] leading-5 [font-family:'Inter',Helvetica]`}
                  >
                    {button.store}
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>
      </div>

      <img
        className="absolute top-1/2 -translate-y-1/2 -right-5 w-[578px] h-[373px]"
        alt="Decorative element"
        src="/multihop/rectangle-7.png"
      />
    </section>
  );
};
