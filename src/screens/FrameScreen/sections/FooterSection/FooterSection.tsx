import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";

const socialLinks = [
  { name: "Facebook", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "LinkedIn", href: "#" },
];

const DownloadButton = ({
  platform,
  icon,
  variant = "default",
}: {
  platform: string;
  icon: string;
  variant?: "default" | "outline";
}) => (
  <Button
    variant={variant}
    className={`inline-flex items-center justify-center gap-2 px-3.5 py-[7px] h-[50px] rounded-lg ${
      variant === "default"
        ? "bg-white text-graysblack border-white hover:bg-white/90"
        : "bg-transparent text-grayswhite border-white hover:bg-white/10"
    }`}
  >
    <img className="w-8 h-8" alt={`${platform} icon`} src={icon} />
    <div className="inline-flex flex-col items-start">
      <div className="text-xs opacity-70 leading-4 font-normal [font-family:'Inter',Helvetica]">
        Download on the
      </div>
      <div className="text-base font-semibold leading-5 [font-family:'Inter',Helvetica]">
        {platform}
      </div>
    </div>
  </Button>
);

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-white">
      <div className="relative w-full h-[1024px] flex justify-center bg-white">
        <img
          className="w-full h-full object-cover"
          alt="Background gradient"
          src="/multihop/freepik--img1-i-need-this-in-black-gradient--6468-1.png"
        />
      </div>

      <div className="absolute top-[200px] left-1/2 -translate-x-1/2 w-full max-w-[1170px] px-4">
        <Card className="relative rounded-[30px] overflow-hidden border-0 bg-transparent">
          <CardContent className="relative p-0">
            <div className="relative w-full h-[540px]">
              <img
                className="absolute inset-0 w-full h-full object-cover rounded-[30px]"
                alt="Card background"
                src="/multihop/rectangle-25.png"
              />

              <div className="absolute top-[491px] left-0 w-[229px] h-[247px] rounded-[114.5px/123.5px] blur-[110px]" />

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-[50px] w-full max-w-[612px] px-4">
                <div className="flex flex-col items-center gap-4 w-full">
                  <p className="max-w-[558px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-normal text-base text-center tracking-[-1.12px] leading-6">
                    The multiverse is alive. Every shadow contains danger. And
                    at the end of the run, the truth is revealed. Each action is
                    a decision. Every choice determines the outcome.
                  </p>
                </div>

                <div className="inline-flex items-center gap-4">
                  <DownloadButton
                    platform="App Store"
                    icon="/multihop/ic-outline-apple.svg"
                    variant="default"
                  />
                  <DownloadButton
                    platform="Google Play"
                    icon="/multihop/mage-playstore.svg"
                    variant="outline"
                  />
                </div>
              </div>

              <div className="absolute top-[488px] right-0 w-[257px] h-[277px] rounded-[128.5px/138.5px] blur-[110px]" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="absolute left-0 bottom-0 w-full flex flex-col items-center gap-8 pt-[100px] pb-8 px-[100px] bg-black">
        <div className="flex items-start justify-between w-full max-w-[1240px]">
          <nav className="inline-flex flex-col items-start gap-4">
            <h3 className="[font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-grayswhite text-2xl tracking-[0] leading-[27px]">
              Follow Us
            </h3>

            <ul className="inline-flex items-start gap-8">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-normal text-grayswhite text-base tracking-[0.40px] leading-5 whitespace-nowrap [font-family:'Inter',Helvetica] hover:opacity-80 transition-opacity"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="inline-flex items-center gap-4">
            <DownloadButton
              platform="App Store"
              icon="/multihop/ic-outline-apple.svg"
              variant="default"
            />
            <DownloadButton
              platform="Google Play"
              icon="/multihop/mage-playstore.svg"
              variant="outline"
            />
          </div>
        </div>

        <Separator className="w-full max-w-[1240px] bg-grayswhite/20" />

        <p className="font-normal text-grayswhite text-base text-center tracking-[0.40px] leading-5 [font-family:'Inter',Helvetica]">
          © 2025 MULTIHOP. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};
