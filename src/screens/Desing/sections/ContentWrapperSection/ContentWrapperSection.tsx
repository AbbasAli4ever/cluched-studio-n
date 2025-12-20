import React from "react";
import { Button } from "../../../../components/ui/button";

const imageColumns = [
  {
    top: "top-[-198px]",
    left: "left-[716px]",
    opacity: "opacity-30",
    images: [
      {
        height: "h-[154.15px]",
        marginLeft: "ml-[-6.12px]",
        marginRight: "mr-[-61.25px]",
        src: "/rectangle-25-2.png",
        alt: "Rectangle",
      },
      {
        height: "h-[445.44px]",
        marginLeft: "ml-[-44.18px]",
        marginRight: "mr-[-44.17px]",
        src: "/rectangle-25-1.png",
        alt: "Rectangle",
      },
      {
        height: "h-[367.15px]",
        marginLeft: "ml-[-33.69px]",
        marginRight: "mr-[-33.69px]",
        src: "/rectangle-22-2.png",
        alt: "Rectangle",
      },
      {
        height: "h-[239.52px]",
        marginLeft: "ml-[-70.82px]",
        marginRight: "mr-[-17.53px]",
        src: "/rectangle-25.png",
        alt: "Rectangle",
      },
    ],
  },
  {
    top: "top-[-116px]",
    left: "left-[1022px]",
    opacity: "opacity-50",
    images: [
      {
        height: "h-[314.54px]",
        marginLeft: "ml-[-26.22px]",
        marginRight: "mr-[-2.33px]",
        src: "/rectangle-25-1.png",
        alt: "Rectangle",
      },
      {
        height: "h-[367.15px]",
        marginLeft: "ml-[-33.69px]",
        marginRight: "mr-[-33.69px]",
        src: "/rectangle-22-1.png",
        alt: "Rectangle",
      },
      {
        height: "h-[445.44px]",
        marginLeft: "ml-[-44.18px]",
        marginRight: "mr-[-44.18px]",
        src: "/rectangle-25-1.png",
        alt: "Rectangle",
      },
      {
        height: "h-[79.13px]",
        marginLeft: "ml-[-70.96px]",
        marginRight: "",
        src: "/rectangle-26.png",
        alt: "Rectangle",
      },
    ],
  },
  {
    top: "top-[-29px]",
    left: "left-[1370px]",
    opacity: "opacity-20",
    images: [
      {
        height: "h-[318.35px]",
        marginLeft: "ml-[-21.13px]",
        marginRight: "",
        src: "/rectangle-22-2.png",
        alt: "Rectangle",
      },
      {
        height: "h-[445.44px]",
        marginLeft: "ml-[-39.34px]",
        marginRight: "",
        src: "/rectangle-23-2.png",
        alt: "Rectangle",
      },
      {
        height: "h-[381.72px]",
        marginLeft: "ml-[-49.34px]",
        marginRight: "",
        src: "/rectangle-25-2.png",
        alt: "Rectangle",
      },
    ],
  },
];

export const ContentWrapperSection = () => {
  return (
    <section className="relative w-full h-[1024px] overflow-hidden bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)]">
      {imageColumns.map((column, columnIndex) => (
        <div
          key={`column-${columnIndex}`}
          className={`flex flex-col w-[300px] items-start gap-[17.43px] absolute ${column.top} ${column.left} rotate-[15deg] ${column.opacity}`}
        >
          {column.images.map((image, imageIndex) => (
            <img
              key={`image-${columnIndex}-${imageIndex}`}
              className={`relative self-stretch w-full ${image.height} ${image.marginLeft} ${image.marginRight} rotate-[-15deg] object-cover`}
              alt={image.alt}
              src={image.src}
            />
          ))}
        </div>
      ))}

      <div className="absolute top-[544px] left-[200px] w-[392px] h-16 flex">
        <h1 className="w-[392px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] h-16 [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-transparent text-xl tracking-[0] leading-8">
          Thousands of worlds. Endless challenges. One place to play them all.
        </h1>
      </div>

      <div className="inline-flex items-center absolute top-[640px] left-[200px]">
        <Button className="relative w-[241px] h-[60px] bg-[url(/frame-9.svg)] bg-[100%_100%] hover:opacity-90 transition-opacity">
          <span className="text-xl leading-[18px] [font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-[#031400] text-center tracking-[0] whitespace-nowrap">
            START PLAYING
          </span>
        </Button>
      </div>
    </section>
  );
};
