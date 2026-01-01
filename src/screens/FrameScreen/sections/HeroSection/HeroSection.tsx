import React from "react";
import { DownloadButton, AppleIconWrapper, PlayStoreIconWrapper } from "./DownloadButton";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="relative w-full h-[700px] sm:h-[700px] md:h-[800px] lg:h-[900px] xl:h-[100vh] bg-white overflow-hidden">
       <header className="absolute top-4 sm:top-5 md:top-6 lg:top-[29px] z-[999] left-1/2 -translate-x-1/2">
          <img
            className="w-32 h-[35px] sm:w-40 sm:h-[43px] md:w-48 md:h-[51px] lg:w-56 lg:h-[60px]"
            alt="Logo"
            src="/multihop/freepik--img1-i-need-just-multihop-remove-adventure-from-he--394.png"
          />
        </header>
      <div className="absolute inset-0 flex">
        <div className="relative w-full h-full">
          <img
            className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full object-cover"
            alt="Background"
            src="/multihop/image-4.png"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(270deg,rgba(0,0,0,0)_1%,rgba(0,0,0,0.9)_64%,rgba(0,0,0,1)_100%)]" />
        </div>

      </div>

      <div className="relative flex flex-col xl:flex-row w-full h-full items-center gap-10 xl:gap-0 xl:justify-between justify-center">


        <div className="flex flex-col justify-center text-start px-4 sm:px-6 md:px-12 lg:px-16  max-w-full xl:max-w-[850px] w-full">
          <h1 className="mb-4 sm:mb-5 md:mb-6"
            style={{
            fontFamily: "'Hitmarker Condensed Bold', sans-serif",
            fontWeight: 700,
          }}>
            <span className="block font-bold text-white text-[42px] sm:text-[40px] md:text-[52px] lg:text-[64px] xl:text-[76px] leading-[1] tracking-wide">
              Run Through <span className="text-[#fdb53f]">Worlds</span>
            </span>
            <span className="block font-bold text-white text-[42px] sm:text-[40px] md:text-[52px] lg:text-[64px] xl:text-[76px] leading-[1] tracking-wide">
              Outrun Your Fate
            </span>
          </h1>

          <p className="mb-0 sm:mb-7 md:mb-8 xl:mb-[32px] w-full max-w-full xl:w-[573px] opacity-80 [font-family:'Inter',Helvetica] font-medium text-white text-base sm:text-base tracking-[-0.50px] leading-5 sm:leading-6">
            Step into a multiverse that never stops. From crumbling kingdoms to
            glowing neon cities, from surreal dreamscapes to shadowed forests,
            every world is alive, dangerous, and full of secrets
          </p>

            <div className="hidden sm:inline-flex flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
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
        <video
          className="w-full max-w-[95%] h-[193px] sm:max-w-[400px] sm:h-[258px] md:max-w-[480px] md:h-[310px] xl:max-w-[578px] xl:h-[373px] object-cover rounded-lg"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/multihop/video1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
         <div className="inline-flex sm:hidden w-full px-4 sm:px-0 flex-col sm:flex-row items-center gap-3 sm:gap-4 sm:w-auto">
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


    </section>
  );
};
