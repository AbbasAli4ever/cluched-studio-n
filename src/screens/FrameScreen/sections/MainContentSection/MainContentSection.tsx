import React from "react";

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="relative w-full h-[1024px] bg-white overflow-hidden">
      <img
        className="absolute top-0 right-[-425px] w-[1440px] h-[1024px] object-cover"
        alt="Freepik i need a"
        src="/multihop/freepik--i-need-a-group-cinematic-shot-of-these-img1-img2-i--647.png"
      />

      <div className="flex flex-col w-[605px] items-start gap-6 absolute top-[calc(50.00%_-_273px)] left-[100px]">
        <div className="relative self-stretch mt-[-1.00px] [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-[#d9d9d9] text-[76px] tracking-[0] leading-[86px]">
          The Chase&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;That Never Ends
        </div>

        <img
          className="absolute top-4 left-[303px] w-[65px] h-[57px] object-cover"
          alt="Character"
          src="/multihop/character-6-1.png"
        />

        <div className="absolute top-[396px] left-0 w-[605px] h-[50px]">
          <div className="absolute top-0 left-0 w-[605px] [font-family:'Inter',Helvetica] font-medium text-[#ffaf38] text-[35px] tracking-[-1.12px] leading-[50px]">
            e
          </div>
        </div>
      </div>

      <div className="absolute top-[57px] left-[76px] w-[303px] h-[287px] bg-[#ffa621] rounded-[151.5px/143.5px] blur-[277.5px] opacity-30" />

      <div className="absolute top-[271px] left-[825px] w-[919px] h-[870px] bg-x-590177 rounded-[459.5px/435px] blur-[500px] opacity-30" />
    </section>
  );
};
