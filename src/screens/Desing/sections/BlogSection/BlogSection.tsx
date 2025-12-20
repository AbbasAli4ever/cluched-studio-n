import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const blogPosts = [
  {
    image: "/group-62.png",
    title: "Why Casual Games Are the Best Stress Relievers",
    description:
      "Life is loud. The notifications never stop; the days fly by, and it seems nearly impossible to find the time to truly unplug.",
  },
  {
    image: "/group-62-1.png",
    title: "Why Casual Games Are the Best Stress Relievers",
    description:
      "Life is loud. The notifications never stop; the days fly by, and it seems nearly impossible to find the time to truly unplug.",
  },
  {
    image: "/group-62-2.png",
    title: "Why cross-platform gaming is the future",
    description:
      "The world of gaming is changing rapidly, and the trend is clear: gamers want freedom",
  },
];

export const BlogSection = ()  => {
  return (
    <section className="relative w-full py-24 overflow-hidden bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)]">
      <div className="container mx-auto px-4">
        <div className="relative mb-16">
          <img
            className="absolute top-0 left-0 w-[606px] h-[61px] opacity-50"
            alt="Decorative element"
            src="/-group--5.png"
          />

          <h2 className="relative bg-[linear-gradient(180deg,rgba(235,243,210,1)_0%,rgba(193,246,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-transparent text-[56px] leading-[72.8px] text-center tracking-[0]">
            Blogs
          </h2>

          <img
            className="absolute top-0 right-0 w-[606px] h-[61px] opacity-50"
            alt="Decorative element"
            src="/-group--4.png"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="bg-transparent border-none overflow-hidden"
            >
              <CardContent className="p-0 flex flex-col gap-5">
                <img
                  className="w-full h-[296px] object-cover"
                  alt={post.title}
                  src={post.image}
                />

                <div className="flex flex-col gap-6">
                  <h3 className="[font-family:'Hitmarker_Normal-Bold',Helvetica] font-bold text-[#ffffff] text-xl tracking-[0] leading-[26px]">
                    {post.title}
                  </h3>

                  <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#ffffff] text-base tracking-[-0.16px] leading-[25.6px]">
                    {post.description}
                  </p>

                  <a
                    href="#"
                    className="inline-flex items-center gap-1 w-fit group"
                  >
                    <span className="[font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[18px] underline whitespace-nowrap">
                      LEARN MORE
                    </span>
                    <ChevronRightIcon className="w-5 h-5 text-white transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
