import React from "react";
import { Button } from "../../../../components/ui/button";

export const AssetShowcaseSection = () => {
  return (
    <section className="relative w-full bg-[linear-gradient(243deg,rgba(226,221,197,1)_0%,rgba(207,255,183,1)_100%)]">
      <div className="relative w-full flex justify-center items-center bg-[url(/background.png)] bg-[length:100%_100%] bg-no-repeat min-h-[720px]">
        <div className="flex flex-col items-center max-w-[706px] px-4 py-[131px]">
          <h2 className="bg-[linear-gradient(90deg,rgba(10,12,1,1)_0%,rgba(117,152,0,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-[56px] text-center tracking-[0] leading-[72.8px]">
            Join the Players
          </h2>

          <p className="max-w-[600px] mt-[25px] bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] text-center [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-transparent text-xl tracking-[0] leading-8">
            Compete on leaderboards, share your best runs, and be part of our
            growing gaming community.
          </p>

          <Button className="mt-[42px] w-64 h-[60px] bg-[url(/rectangle-5-1.svg)] bg-[length:100%_100%] bg-no-repeat border-0 hover:opacity-90">
            <div className="flex gap-2 items-center">
              <img className="w-7 h-7" alt="Icon" src="/icon.svg" />
              <span className="bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-transparent text-xl text-center tracking-[0] leading-[40.0px] whitespace-nowrap">
                JOIN THE COMMUNITY
              </span>
            </div>
          </Button>
        </div>
      </div>
    </section>
  );
};
