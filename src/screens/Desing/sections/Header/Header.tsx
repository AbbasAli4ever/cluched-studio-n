import { SolidButton } from "@/components/SolidButton";

const navigationItems = [
  { label: "Home", href: "#" },
  { label: "Games", href: "#" },
  { label: "About Us", href: "#" },
];

export const Header = () => {
  return (

      <header className="fixed mx-auto w-full  max-w-[1148px] flex items-center justify-between  top-8 left-[200px] right-[200px] z-50 backdrop-blur-md">
        <div className="relative w-[141px] h-[55px] bg-[url(/image--clutched-studio-.png)] bg-cover bg-center" />

        <nav className="flex items-center gap-[30px]">
          <div className="flex items-center gap-5">
            {navigationItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="[font-family:'Hitmarker_Normal-Regular',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-[16.8px] whitespace-nowrap hover:text-[#b6f500] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

         <SolidButton icon="/vector.svg" text="START PLAYING" />
        </nav>
      </header>
  
)}