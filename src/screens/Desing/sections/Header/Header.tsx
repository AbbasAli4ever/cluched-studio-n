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

          <div className="relative w-64 h-[73px]">
            <img
              className="absolute top-px left-0 w-64 h-[72px]"
              alt="Frame"
              src="/frame-9-1.svg"
            />

            <div className="flex items-center gap-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative w-[30px] h-7">
                <img
                  className="absolute w-[66.67%] h-[75.00%] top-[8.93%] left-[17.49%]"
                  alt="PlayIcon icon"
                  src="/vector.svg"
                />
              </div>

              <span className="bg-[linear-gradient(180deg,rgba(14,14,14,1)_0%,rgba(0,0,0,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Hitmarker_Condensed-Regular',Helvetica] font-normal text-xl text-center tracking-[0] leading-[18px] whitespace-nowrap">
                START PLAYING
              </span>
            </div>

            <div className="flex flex-col w-[30px] items-start gap-1 absolute top-2.5 left-1/2 -translate-x-1/2 opacity-50">
              <img className="w-full h-px" alt="Line" src="/line-7.svg" />
              <img className="w-full h-px" alt="Line" src="/line-7.svg" />
              <img className="w-full h-px" alt="Line" src="/line-7.svg" />
            </div>

            <div className="flex flex-col w-[30px] items-start gap-1 absolute left-1/2 -translate-x-1/2 bottom-2.5 opacity-50">
              <img className="w-full h-px" alt="Line" src="/line-7.svg" />
              <img className="w-full h-px" alt="Line" src="/line-7.svg" />
              <img className="w-full h-px" alt="Line" src="/line-7.svg" />
            </div>
          </div>
        </nav>
      </header>
  
)}