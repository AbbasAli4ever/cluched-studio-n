"use client"
import { SolidButton } from "@/components/SolidButton";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Games", href: "/games" },
  { label: "About Us", href: "/about" },
];

export const Header = () => {
  const pathname = usePathname();

  return (
    <header className="fixed top-8 left-1/2 -translate-x-1/2 w-full max-w-[1148px] flex items-center justify-between z-50 backdrop-blur-md px-6">
      <Link href="/">
        <div className="relative w-[141px] h-[55px] bg-[url(/image--clutched-studio-.png)] bg-cover bg-center cursor-pointer" />
      </Link>

      <nav className="flex items-center gap-[30px]">
        <div className="flex items-center gap-5">
          {navigationItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={index}
                href={item.href}
                className={`[font-family:'Hitmarker_Normal-Regular',Helvetica] font-normal text-sm text-center tracking-[0] leading-[16.8px] whitespace-nowrap transition-colors cursor-pointer ${
                  isActive ? "text-[#C1F611]" : "text-white hover:text-[#b6f500]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <SolidButton icon="/vector.svg" text="START PLAYING" href="https://play.google.com/store/apps/details?id=com.SwiftNine.ProjectDellingr"/>
      </nav>
    </header>
  );
};