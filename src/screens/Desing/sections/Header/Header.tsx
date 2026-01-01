"use client"
import { SolidButton } from "@/components/SolidButton";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Games", href: "/#games" },
  { label: "About Us", href: "/#about" },
];

export const Header = () => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["games", "about"];
      let currentSection = "";

      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
          const rect = section.getBoundingClientRect();
          const isInView = rect.top <= 200 && rect.bottom >= 200;
          if (isInView) {
            currentSection = sectionId;
            break;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const id = href.substring(2);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    // Close mobile menu after clicking a link
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="fixed top-0 left-0 w-full px-0 sm:px-4 xl:px-[150px] right-0 z-50">
      {/* Main Header */}
      <header className="mx-auto mt-4 md:mt-8 w-[calc(100%-1.5rem)] md:w-full flex items-center justify-between backdrop-blur-md px-4 md:px-6 py-3 md:py-0 rounded-xl md:rounded-none bg-black/40 md:bg-transparent border border-white/5 md:border-none">
        <Link href="/" className="flex-shrink-0">
          <div className="relative w-[100px] h-[39px] md:w-[141px] md:h-[55px] bg-[url(/image--clutched-studio-.png)] bg-contain bg-no-repeat bg-center cursor-pointer transition-transform hover:scale-105" />
        </Link>

        {/* Desktop Navigation - Visible on md and above */}
        <nav className="hidden md:flex items-center gap-[30px]">
          <div className="flex items-center gap-5">
            {navigationItems.map((item, index) => {
              let isActive = pathname === item.href;

              // Special handling for hash links
              if (item.href.startsWith("/#")) {
                const sectionId = item.href.substring(2);
                isActive = pathname === "/" && activeSection === sectionId;
              }

              return (
                <Link
                  key={index}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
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

        {/* Mobile Hamburger Menu Button - Visible on mobile only */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 relative z-[60]"
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2 bg-[#C1F611]' : ''}`} />
          <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2 bg-[#C1F611]' : ''}`} />
        </button>
      </header>

      {/* Mobile Dropdown Menu - Slides down from header */}
      <div className={`md:hidden mx-auto w-[calc(100%-1.5rem)] max-w-[1148px] transition-all duration-300 ease-in-out ${
        isMobileMenuOpen ? 'max-h-[600px] opacity-100 mt-2' : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <div className="bg-black/95 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl">
          <div className="flex flex-col px-4 pt-4 pb-2 space-y-1">
            {navigationItems.map((item, index) => {
              let isActive = pathname === item.href;

              // Special handling for hash links
              if (item.href.startsWith("/#")) {
                const sectionId = item.href.substring(2);
                isActive = pathname === "/" && activeSection === sectionId;
              }

              return (
                <Link
                  key={index}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`[font-family:'Hitmarker_Normal-Regular',Helvetica] font-normal text-base py-3 px-4 rounded-lg text-left transition-all duration-200 ${
                    isActive
                      ? "text-[#C1F611] bg-[#C1F611]/10"
                      : "text-white hover:text-[#C1F611] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-8 pb-8 px-6 flex justify-center items-center">
            <div className="relative">
              <SolidButton icon="/vector.svg" text="START PLAYING" href="https://play.google.com/store/apps/details?id=com.SwiftNine.ProjectDellingr"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};