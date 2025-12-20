import React from "react";

const platformIcons = [
  {
    type: "custom",
    content: (
      <div className="relative w-[75px] h-[75px]">
        <div className="relative top-[calc(50.00%_-_32px)] left-[calc(50.00%_-_24px)] w-[50px] h-[66px]">
          <img
            className="absolute top-0 left-[17px] w-[33px] h-[66px]"
            alt="Mask group"
            src="/mask-group.png"
          />
          <div className="absolute top-[calc(50.00%_-_17px)] left-[calc(50.00%_-_25px)] w-[34px] h-[34px] bg-white rounded-[17px] border border-solid border-[#ffffff]" />
        </div>
      </div>
    ),
  },
  {
    type: "image",
    src: "/image-5.png",
  },
  {
    type: "image",
    src: "/image-3.png",
  },
  {
    type: "image",
    src: "/image-4.png",
  },
  {
    type: "image",
    src: "/image-6.png",
  },
];

export const DesktopFeaturesSection = () => {
  return (
    <section className="relative w-full bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] py-[100px]">
      <div className="relative max-w-[1440px] mx-auto px-4">
        <img
          className="absolute top-0 left-0 w-[456px] h-[61px]"
          alt="Group"
          src="/-group--3.png"
        />

        <img
          className="absolute top-0 right-0 w-[454px] h-[61px]"
          alt="Group"
          src="/-group--2.png"
        />

        <div className="flex flex-col items-center gap-6">
          <h2 className="w-full max-w-[1040px] text-[56px] text-center leading-[72.8px] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white tracking-[0]">
            Play Anywhere
          </h2>

          <p className="w-full max-w-[600px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-transparent text-xl text-center tracking-[0] leading-8">
            High-performance gaming tailored for the most popular platforms. We
            develop natively for mobile and PC to deliver the best possible
            player experience
          </p>

          <div className="flex items-center justify-center gap-0 mt-[120px]">
            {platformIcons.map((icon, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-2.5 p-[50px] [background:radial-gradient(50%_50%_at_50%_16%,rgba(14,14,14,1)_52%,rgba(82,102,15,1)_100%,rgba(0,0,0,1)_100%)]"
              >
                {icon.type === "custom" ? (
                  icon.content
                ) : (
                  <div
                    className="w-[75px] h-[75px] bg-[100%_100%]"
                    style={{ backgroundImage: `url(${icon.src})` }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
