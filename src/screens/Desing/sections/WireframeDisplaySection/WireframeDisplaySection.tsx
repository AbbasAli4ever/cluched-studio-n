import React from "react";

const features = [
  {
    title: "One Studio. Endless Play.",
    description:
      "Multiple games, one seamless studio. Jump in instantly with zero friction, pick a game and you're playing in seconds.",
    isActive: true,
  },
  {
    title: "Immersive & Polished Experiences",
    description:
      "Bold visuals, fluid animations, cinematic sound, and responsive controls come together for gameplay that feels smooth, fair, and deeply engaging.",
    isActive: false,
  },
  {
    title: "Always Fresh, Always Fun",
    description: "New games, updates, and challenges keep things exciting.",
    isActive: false,
  },
  {
    title: "Gaming that moves with you",
    description:
      "From quick sessions to deep play, across phones, computers, and consoles, optimized performance lets your games follow your mood and your device, no lag, no limits, just smooth, immersive gameplay that feels right every time you play.",
    isActive: false,
  },
];

export const WireframeDisplaySection = () => {
  return (
    <section className="relative w-full bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)]">
      <div className="container mx-auto px-[200px] py-[200px]">
        <div className="flex flex-col gap-3 mb-[231px]">
          <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#9e9e9e] text-xl tracking-[0] leading-[36.6px]">
            BUILT FOR PLAYERS
          </div>

          <h2 className="[font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white text-[56px] tracking-[0] leading-[61.6px] max-w-[510px]">
            What you can Expect
          </h2>
        </div>

        <div className="flex gap-[223px] items-start">
          <div className="flex-shrink-0">
            <img
              className="w-[312px] h-[403px]"
              alt="Wireframe illustration"
              src="/1.svg"
            />
          </div>

          <div className="flex-1 max-w-[505px]">
            <div className="flex flex-col gap-[150px]">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-[9px] ${
                    !feature.isActive ? "opacity-0" : ""
                  }`}
                >
                  <div className="relative w-5 h-5 bg-[#1d1d1d] rounded-[10px] flex-shrink-0">
                    {feature.isActive && (
                      <div className="absolute top-1 left-1 w-3 h-3 bg-app-primary rounded-md" />
                    )}
                  </div>

                  <div className="flex flex-col gap-4 flex-1">
                    <h3 className="[font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white text-[32px] tracking-[0] leading-[35.2px]">
                      {feature.title}
                    </h3>

                    <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#ffffff] text-xl tracking-[0] leading-8">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-[34px]">
          <img
            className="w-[1040px] h-[5px]"
            alt="Progress indicator"
            src="/group-65.png"
          />
        </div>
      </div>
    </section>
  );
};
