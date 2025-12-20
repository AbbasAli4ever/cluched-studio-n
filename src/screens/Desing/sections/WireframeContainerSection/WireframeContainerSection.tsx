import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";

const testimonials = [
  {
    quote:
      "Smooth gameplay and super addictive. Easily one of the best runner games I've played",
    name: "Sofian Arshad",
    location: "Pakistan",
    avatar: "/ellipse-3.png",
    fallback: "SA",
  },
  {
    quote: "Great controls, fun levels, and runs perfectly on my phone",
    name: "Waseem",
    location: "Pakistan",
    avatar: "/ellipse-3-2.png",
    fallback: "W",
  },
  {
    quote:
      "Can't stop playing! The progression system keeps me coming back every day.",
    name: "Sofian Arshad",
    location: "Pakistan",
    avatar: "/ellipse-3.png",
    fallback: "SA",
  },
];

const paginationDots = [{ active: true }, { active: false }, { active: false }];

export const WireframeContainerSection = ()  => {
  return (
    <section className="relative w-full bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)]">
      <div className="relative bg-[#ffffff]">
        <img
          className="w-full h-full object-cover"
          alt="Feedback"
          src="/feedback1-2x-1.png"
        />

        <div className="absolute top-1/2 right-0 -translate-y-1/2 flex flex-col w-[521px] items-end gap-8 pr-[199px]">
          <div className="relative self-stretch w-full h-[188px] overflow-hidden">
            <div className="inline-flex items-center gap-[33px]">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`w-[520.5px] h-[188px] text-[32px] leading-[41.6px] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white tracking-[0] ${
                    index === 1 ? "opacity-0" : ""
                  }`}
                >
                  {testimonial.quote}
                </div>
              ))}
            </div>
          </div>

          <div className="relative self-stretch w-full h-[75px] overflow-hidden">
            <div className="w-[1491px] flex gap-[897px]">
              {testimonials.slice(0, 2).map((testimonial, index) => (
                <div
                  key={index}
                  className="flex w-[297px] h-[75px] items-center gap-[15px]"
                >
                  <Avatar className="w-[75px] h-[75px]">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col items-start gap-4 flex-1">
                    <div className="self-stretch [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-white text-xl tracking-[0] leading-[26px]">
                      {testimonial.name}
                    </div>

                    <div className="self-stretch [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-white text-base tracking-[0] leading-[20.8px]">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="inline-flex items-center gap-2">
            {paginationDots.map((dot, index) => (
              <div
                key={index}
                className={`h-4 rounded-[455px] ${
                  dot.active
                    ? "w-[53px] bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)]"
                    : "w-4 bg-[#d9d9d9] opacity-50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
