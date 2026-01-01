import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";
import { AppleIconWrapper, DownloadButton, PlayStoreIconWrapper } from "../HeroSection/DownloadButton";

const socialLinks = [
  { name: "Facebook", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "LinkedIn", href: "#" },
];



export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-white" style={{ zIndex: 10 }}>
      <div className="relative w-full h-[900px] sm:h-[900px] md:h-[1000px] lg:h-[1124px] xl:h-[1224px] flex justify-center bg-white">
        <img
          className="w-full h-full object-cover"
          alt="Background gradient"
          src="/multihop/freepik--img1-i-need-this-in-black-gradient--6468-1.png"
        />
      </div>

      <div className="absolute top-[80px] sm:top-[120px] md:top-[150px] lg:top-[180px] xl:top-[200px] left-1/2 -translate-x-1/2 w-full max-w-[1170px] px-4">
        <Card className="relative rounded-[20px] sm:rounded-[25px] xl:rounded-[30px] overflow-hidden border-0 bg-transparent">
          <CardContent className="relative p-0">
            <div className="relative w-full h-[400px] sm:h-[460px] md:h-[500px] lg:h-[520px] xl:h-[540px] bg-black">
              {/* Noise overlay */}
              <div className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-50 noise-[48,20,20]" />

              {/* Bottom glow effect */}
              <div className="absolute -bottom-[75px] sm:-bottom-[100px] xl:-bottom-[150px] rounded-full -right-[150px] sm:-right-[200px] xl:-right-[300px] w-[400px] sm:w-[600px] xl:w-[800px] -rotate-45 h-[200px] sm:h-[300px] xl:h-[400px] bg-[#1a0451] blur-[80px]" />
              <div className="absolute -top-[150px] sm:-top-[200px] xl:-top-[300px] rounded-full -left-[150px] sm:-left-[200px] xl:-left-[300px] w-[400px] sm:w-[600px] xl:w-[800px] -rotate-12 h-[200px] sm:h-[300px] xl:h-[400px] bg-[#240278] blur-[80px]" />
              <div className="absolute -bottom-[125px] sm:-bottom-[180px] xl:-bottom-[250px] rounded-full -right-[50px] sm:-right-[70px] xl:-right-[100px] w-[150px] sm:w-[220px] xl:w-[300px] -rotate-45 h-[150px] sm:h-[220px] xl:h-[300px] bg-[#FEBE45] blur-[80px]" />
             <div className="absolute -bottom-[125px] sm:-bottom-[180px] xl:-bottom-[250px] rounded-full -right-[50px] sm:-right-[70px] xl:-right-[100px] w-[150px] sm:w-[220px] xl:w-[300px] -rotate-45 h-[150px] sm:h-[220px] xl:h-[300px] bg-[#FEBE45] blur-[80px]" />
              <div className="absolute -bottom-[175px] sm:-bottom-[250px] xl:-bottom-[350px] rounded-full -left-[50px] sm:-left-[70px] xl:-left-[100px] w-[200px] sm:w-[300px] xl:w-[400px] -rotate-12 h-[200px] sm:h-[300px] xl:h-[400px] bg-[#230c5c] blur-[80px]" />

              <div className="absolute -bottom-[175px] sm:-bottom-[250px] xl:-bottom-[350px] rounded-full -left-[50px] sm:-left-[70px] xl:-left-[100px] w-[200px] sm:w-[300px] xl:w-[400px] -rotate-12 h-[200px] sm:h-[300px] xl:h-[400px] bg-[#FEBE45] blur-[80px]" />

              <div className="hidden xl:block absolute top-[491px] left-0 w-[229px] h-[247px] rounded-[114.5px/123.5px] blur-[50px]" />

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-6 sm:gap-8 xl:gap-[50px] w-full max-w-[712px] px-4">
                <div className="flex flex-col items-center gap-3 sm:gap-4 w-full">
                   <h1 className="mb-3 sm:mb-4 md:mb-5 xl:mb-6"
            style={{
            fontFamily: "'Hitmarker Condensed Bold', sans-serif",
            fontWeight: 700,
          }}>
            <span className="block font-bold text-white text-[28px] sm:text-[36px] md:text-[48px] lg:text-[60px] xl:text-[76px] leading-[1] tracking-wide text-center">
              The Chase <span className="text-[#fdb53f]">Awaits...</span>
            </span>
            <span className="block font-bold text-white text-[28px] sm:text-[36px] md:text-[48px] lg:text-[60px] xl:text-[76px] leading-[1] tracking-wide text-center">
              Can You Keep Up?
            </span>
          </h1>
                  <p className="max-w-[558px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-sm sm:text-base text-center tracking-[-1.12px] leading-5 sm:leading-6">
                    The multiverse is alive. Every shadow contains danger. And
                    at the end of the run, the truth is revealed. Each action is
                    a decision. Every choice determines the outcome.
                  </p>
                </div>

                <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
                  <DownloadButton
                                platform="App Store"
                                icon={<AppleIconWrapper />}
                                variant="default"
                              />
                              <DownloadButton
                                platform="Google Play"
                                icon={<PlayStoreIconWrapper />}
                                variant="outline"
                              />
                </div>
              </div>

              <div className="hidden xl:block absolute top-[488px] right-0 w-[257px] h-[277px] rounded-[128.5px/138.5px] blur-[110px]" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="absolute left-0 bottom-0 w-full flex flex-col items-center gap-6 sm:gap-8 pt-12 sm:pt-16 md:pt-20 xl:pt-[100px] pb-6 sm:pb-8 px-4 sm:px-6 md:px-12 xl:px-[100px] bg-black text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full max-w-[1240px] gap-6 sm:gap-8">
          <nav className="inline-flex flex-col items-start gap-3 sm:gap-4 w-full sm:w-auto">
            <h3 className="[font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-grayswhite text-xl sm:text-2xl tracking-[0] leading-[1.13]"
            style={{
            fontFamily: "'Hitmarker Condensed Bold', sans-serif",
            fontWeight: 700,
          }}>
              Follow Us
            </h3>

            <ul className="inline-flex flex-wrap items-start gap-4 sm:gap-6 xl:gap-8">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-normal text-grayswhite text-sm sm:text-base tracking-[0.40px] leading-5 whitespace-nowrap [font-family:'Inter',Helvetica] hover:opacity-80 transition-opacity"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
           <DownloadButton
                         platform="App Store"
                         icon={<AppleIconWrapper />}
                         variant="default"
                       />
                       <DownloadButton
                         platform="Google Play"
                         icon={<PlayStoreIconWrapper />}
                         variant="outline"
                       />
          </div>
        </div>

        <Separator className="w-full max-w-[1240px] bg-grayswhite/20" />

        <p className="font-normal text-grayswhite text-sm sm:text-base text-center tracking-[0.40px] leading-5 [font-family:'Inter',Helvetica]">
          © 2025 MULTIHOP. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};
