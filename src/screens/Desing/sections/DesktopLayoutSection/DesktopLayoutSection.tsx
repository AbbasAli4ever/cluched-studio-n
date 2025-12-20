import React from "react";
import { Button } from "../../../../components/ui/button";

const navigationLinks = [
  { label: "Games", href: "#games" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const downloadButtons = [
  {
    icon: "/image-5-1.png",
    label: "Play Store",
  },
  {
    icon: "/image-5-2.png",
    label: "App Store",
  },
];

export const DesktopLayoutSection = () => {
  return (
    <footer className="relative w-full bg-black">
      <div className="relative w-full h-[684px]">
        <img
          className="absolute top-[calc(50.00%_-_178px)] left-[calc(50.00%_-_430px)] w-[860px] h-[483px] object-cover"
          alt="Clutched"
          src="/clutched-1-2.png"
        />

        <img
          className="absolute top-[450px] left-[822px] w-[618px] h-0.5"
          alt="Line"
          src="/line-1.svg"
        />

        <nav className="inline-flex items-center gap-[37px] absolute top-[504px] left-[201px]">
          {navigationLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="relative w-fit mt-[-1.00px] [font-family:'Hitmarker_Text-Regular',Helvetica] font-normal text-[#9e9e9e] text-xl tracking-[0] leading-[30.0px] whitespace-nowrap hover:text-white transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="inline-flex items-start gap-5 absolute top-[499px] left-[940px]">
          {downloadButtons.map((button, index) => (
            <Button
              key={index}
              variant="ghost"
              className="inline-flex items-start px-4 py-2 bg-[#ffffff0d] border border-solid border-[#fffefe1a] hover:bg-[#ffffff1a] transition-colors cursor-pointer h-auto"
            >
              <div
                className="w-6 h-6 relative bg-[100%_100%]"
                style={{ backgroundImage: `url(${button.icon})` }}
              />
              <span className="relative w-fit mt-[-1.00px] [font-family:'Hitmarker_Text-Regular',Helvetica] font-normal text-[#ffffff] text-[17.5px] tracking-[0] leading-[25.0px] whitespace-nowrap">
                {button.label}
              </span>
            </Button>
          ))}
        </div>

        <div className="flex flex-col w-[1040px] h-[66px] items-start pt-[41.04px] pb-0 px-0 absolute left-[calc(50.00%_-_520px)] bottom-[27px] border-t [border-top-style:solid] border-[#fffefe0d]">
          <div className="relative self-stretch w-full h-[25.02px]">
            <p className="absolute -top-px left-[calc(50.00%_-_181px)] w-[363px] [font-family:'Hitmarker_Text-Regular',Helvetica] font-normal text-[#9e9e9e] text-base text-center tracking-[0] leading-[25.0px]">
              © 2025 Clutched Studio. All rights reserved.
            </p>
          </div>
        </div>

        <img
          className="absolute top-[450px] left-0 w-[619px] h-0.5"
          alt="Line"
          src="/line-2.svg"
        />

        <img
          className="absolute w-[101.27%] top-0 left-0 h-[118px]"
          alt="Group"
          src="/-group--6.png"
        />
      </div>
    </footer>
  );
};
