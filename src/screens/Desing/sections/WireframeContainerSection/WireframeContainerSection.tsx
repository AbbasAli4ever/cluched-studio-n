"use client"
import React, { useState, useEffect } from "react";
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
    background: "/feedback1-2x-1.png",
  },
  {
    quote: "Great controls, fun levels, and runs perfectly on my phone",
    name: "Waseem",
    location: "Pakistan",
    avatar: "/ellipse-3-2.png",
    fallback: "W",
    background: "/feedback1@2x 1.png",
  },
  {
    quote:
      "Can't stop playing! The progression system keeps me coming back every day.",
    name: "Muhammad Bilal",
    location: "Pakistan",
    avatar: "/ellipse-3.png",
    fallback: "SA",
    background: "/feedback1@2x 1 (1).png",
  },
];

export const WireframeContainerSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
        setIsAnimating(false);
      }, 1000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[1024px] bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)]" data-aos="slide-up" data-aos-delay="0">
      <div className="relative bg-[#000000] h-full w-full overflow-hidden">
        {/* Background Images with Slide Animation */}
        {testimonials.map((testimonial, index) => {
          const isActive = index === currentIndex;

          return (
            <div
              key={`bg-${index}`}
              className="absolute inset-0"
              style={{
                opacity: isActive ? 1 : 0,
                pointerEvents: isActive ? 'auto' : 'none',
                transition: 'opacity 1000ms ease-in-out',
              }}
            >
              <img
                className="w-full h-full object-cover"
                alt={`Feedback ${index + 1}`}
                src={testimonial.background}
                style={{
                  transform: isActive ? 'translateX(0)' : 'translateX(50px)',
                  transition: 'transform 1000ms ease-in-out',
                }}
              />
            </div>
          );
        })}

        <div className="absolute top-1/2 right-[200px] -translate-y-1/2 flex flex-col w-[521px] items-end gap-8">
          {/* Quote Section with Slide Animation */}
          <div className="relative self-stretch w-full h-[188px] overflow-hidden">
            <div
              className="flex transition-transform duration-1000 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 553.5}px)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={`quote-${index}`}
                  className="flex-shrink-0 w-[520.5px] h-[188px] text-[32px] leading-[41.6px] font-bold text-white tracking-[0] mr-[33px] transition-opacity duration-1000"
                  style={{
                    fontFamily: "'Hitmarker Normal', sans-serif",
                    fontWeight: 700,
                    opacity: index === currentIndex ? 1 : 0.3,
                  }}
                >
                  {testimonial.quote}
                </div>
              ))}
            </div>
          </div>

          {/* Author Section with Slide Animation */}
          <div className="relative self-stretch w-full h-[75px] overflow-hidden">
            <div
              className="flex transition-transform duration-1000 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 521}px)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={`author-${index}`}
                  className="flex flex-shrink-0 w-[297px] h-[75px] items-center gap-[15px] mr-[224px] transition-opacity duration-1000"
                  style={{
                    opacity: index === currentIndex ? 1 : 0.3,
                  }}
                >
                  <Avatar className="w-[75px] h-[75px]">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col items-start gap-4 flex-1">
                    <div
                      className="self-stretch font-bold text-white text-xl tracking-[0] leading-[26px]"
                      style={{
                        fontFamily: "'Hitmarker Normal', sans-serif",
                        fontWeight: 700,
                      }}
                    >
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

          {/* Pagination Dots with Active State */}
          <div className="inline-flex items-center gap-2">
            {testimonials.map((_, index) => (
              <div
                key={`dot-${index}`}
                className={`h-4 rounded-[455px] transition-all duration-1000 ease-in-out ${
                  index === currentIndex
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
