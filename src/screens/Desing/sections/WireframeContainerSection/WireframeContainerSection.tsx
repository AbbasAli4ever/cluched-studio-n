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
    name: "James Smith",
    location: "United States",
    avatar: "/ellipse-3.png",
    fallback: "SA",
    background: "/feedback1-2x-1.png",
  },
  {
    quote: "Great controls, fun levels, and runs perfectly on my phone",
    name: "Emily Johnson",
    location: "Italy",
    avatar: "/ellipse-3-2.png",
    fallback: "W",
    background: "/feedback1@2x 1.png",
  },
  {
    quote:
      "Can't stop playing! The progression system keeps me coming back every day.",
    name: "Oliver Brown",
    location: "France",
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
    <section className="relative w-full h-[600px] sm:h-[700px] md:h-[800px] lg:h-[900px] xl:h-[1024px] bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)]" data-aos="slide-up" data-aos-delay="0">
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

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 sm:left-auto sm:right-4 sm:translate-x-0 md:right-8 lg:right-16 xl:right-[200px] flex flex-col w-[90%] max-w-[340px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[480px] xl:w-[521px] xl:max-w-none items-center sm:items-end gap-4 sm:gap-5 md:gap-6 lg:gap-7 xl:gap-8 px-4 sm:px-0">
          {/* Quote Section with Slide Animation */}
          <div className="relative self-stretch w-full h-auto min-h-[120px] sm:min-h-[140px] md:min-h-[160px] lg:min-h-[180px] xl:h-[188px] overflow-hidden">
            <div
              className="flex transition-transform duration-1000 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={`quote-${index}`}
                  className="flex-shrink-0 w-full text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px] xl:text-[32px] leading-[1.3] font-bold text-white tracking-[0] pr-4 transition-opacity duration-1000"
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
          <div className="relative self-stretch w-full h-[60px] sm:h-[65px] md:h-[70px] xl:h-[75px] overflow-hidden">
            <div
              className="flex transition-transform duration-1000 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={`author-${index}`}
                  className="flex flex-shrink-0 w-full items-center gap-[10px] sm:gap-[12px] md:gap-[14px] xl:gap-[15px] pr-4 transition-opacity duration-1000"
                  style={{
                    opacity: index === currentIndex ? 1 : 0.3,
                  }}
                >
                  <Avatar className="w-[60px] h-[60px] sm:w-[65px] sm:h-[65px] md:w-[70px] md:h-[70px] xl:w-[75px] xl:h-[75px]">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col items-start gap-2 sm:gap-3 md:gap-3.5 xl:gap-4 flex-1">
                    <div
                      className="self-stretch font-bold text-white text-base sm:text-lg md:text-lg xl:text-xl tracking-[0] leading-[1.3]"
                      style={{
                        fontFamily: "'Hitmarker Normal', sans-serif",
                        fontWeight: 700,
                      }}
                    >
                      {testimonial.name}
                    </div>

                    <div className="self-stretch [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-white text-sm sm:text-sm md:text-base tracking-[0] leading-[1.3]">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots with Active State */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2">
            {testimonials.map((_, index) => (
              <div
                key={`dot-${index}`}
                className={`h-3 sm:h-3.5 md:h-3.5 xl:h-4 rounded-[455px] transition-all duration-1000 ease-in-out ${
                  index === currentIndex
                    ? "w-[40px] sm:w-[45px] md:w-[50px] xl:w-[53px] bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)]"
                    : "w-3 sm:w-3.5 md:w-3.5 xl:w-4 bg-[#d9d9d9] opacity-50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
