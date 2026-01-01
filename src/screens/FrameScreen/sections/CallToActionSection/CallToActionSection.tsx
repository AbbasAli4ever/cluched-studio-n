import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ImageCard } from "../../../../components/ImageCard/ImageCard";
import { MobileImageCard } from "../../../../components/ImageCard/MobileImageCard";

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const gameCards = [
  {
    id: 1,
    title: "FlappyChrono BladesRunner",
    description: "Take a fast-paced, rogue-like journey through time.",
    frameImage: "/multihop/slide3.jpg",
  },
  {
    id: 2,
    title: "Project Eclipse",
    description:
      "Ancient ruins A stealth action game where survival depends on light and shadow. decaying buildings, echoes of past failures, and trap",
    frameImage: "/game-1.png",
  },
  {
    id: 3,
    title: "Mystic Skies",
    description:
      "Discover hidden worlds, fight terrifying creatures, and explore floating islands.",
    frameImage: "/multihop/slide1.jpg",
  },
];

// Position configurations for each slot - will be calculated responsively
const getResponsivePositions = (containerWidth: number) => {
  // Mobile (< 640px)
  if (containerWidth < 640) {
    const spacing = 58;
    const sideCardWidth = 80;
    const sideCardHeight = 120;
    const centerCardWidth = 320;
    const centerCardHeight = 480;
    const centerX = (containerWidth - centerCardWidth) / 2;

    return {
      left: {
        width: sideCardWidth,
        height: sideCardHeight,
        x: spacing,
        zIndex: 1,
        scale: 0.8
      },
      center: {
        width: centerCardWidth,
        height: centerCardHeight,
        x: centerX,
        zIndex: 10,
        scale: 1.0
      },
      right: {
        width: sideCardWidth,
        height: sideCardHeight,
        x: containerWidth - sideCardWidth - spacing,
        zIndex: 1,
        scale: 0.8
      },
    };
  }
  // Small (640px - 768px)
  else if (containerWidth < 768) {
    const spacing = 12;
    const sideCardWidth = 120;
    const sideCardHeight = 160;
    const centerCardWidth = 450;
    const centerCardHeight = 350;

    return {
      left: {
        width: sideCardWidth,
        height: sideCardHeight,
        x: spacing,
        zIndex: 1,
        scale: 0.85
      },
      center: {
        width: centerCardWidth,
        height: centerCardHeight,
        x: sideCardWidth + spacing * 2,
        zIndex: 10,
        scale: 1.0
      },
      right: {
        width: sideCardWidth,
        height: sideCardHeight,
        x: containerWidth - sideCardWidth - spacing,
        zIndex: 1,
        scale: 0.85
      },
    };
  }
  // Medium (768px - 1024px)
  else if (containerWidth < 1024) {
    const spacing = 16;
    const sideCardWidth = 160;
    const sideCardHeight = 200;
    const centerCardWidth = 610;
    const centerCardHeight = 400;

    return {
      left: {
        width: sideCardWidth,
        height: sideCardHeight,
        x: spacing,
        zIndex: 1,
        scale: 0.9
      },
      center: {
        width: centerCardWidth,
        height: centerCardHeight,
        x: sideCardWidth + spacing * 2,
        zIndex: 10,
        scale: 1.0
      },
      right: {
        width: sideCardWidth,
        height: sideCardHeight,
        x: containerWidth - sideCardWidth - spacing,
        zIndex: 1,
        scale: 0.9
      },
    };
  }
  // Large (1024px - 1280px)
  else if (containerWidth < 1280) {
    const spacing = 20;
    const sideCardWidth = 200;
    const sideCardHeight = 220;
    const centerCardWidth = 780;
    const centerCardHeight = 450;

    return {
      left: {
        width: sideCardWidth,
        height: sideCardHeight,
        x: spacing,
        zIndex: 1,
        scale: 0.92
      },
      center: {
        width: centerCardWidth,
        height: centerCardHeight,
        x: sideCardWidth + spacing * 2,
        zIndex: 10,
        scale: 1.0
      },
      right: {
        width: sideCardWidth,
        height: sideCardHeight,
        x: containerWidth - sideCardWidth - spacing,
        zIndex: 1,
        scale: 0.92
      },
    };
  }
  // XL and above (>= 1280px)
  else {
    return {
      left: { width: 286, height: 265, x: 0, zIndex: 1, scale: 0.95 },
      center: { width: 812, height: 488, x: 300, zIndex: 10, scale: 1.0 },
      right: { width: 286, height: 265, x: 1126, zIndex: 1, scale: 0.95 },
    };
  }
};

const TRANSITION_DURATION = 1.5;
const AUTO_ROTATE_INTERVAL = 4000;

export const CallToActionSection = (): JSX.Element => {
  const [currentRotation, setCurrentRotation] = useState(0);
  const [activeStates, setActiveStates] = useState<boolean[]>([false, true, false]); // Track active state for each card
  // Keep initial render consistent between server and client to avoid hydration mismatches.
  const [isMobileView, setIsMobileView] = useState(false);
  const [positions, setPositions] = useState(() => getResponsivePositions(1440));
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mobileCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mobileSectionRef = useRef<HTMLDivElement | null>(null);

  // Get the position for a card based on current rotation
  const getCardPosition = (cardIndex: number) => {
    // Calculate which position this card is in (left, center, right)
    // Left card becomes center, center becomes right, right wraps to left
    const totalCards = gameCards.length;
    const relativePosition = (cardIndex - currentRotation + totalCards) % totalCards;

    switch (relativePosition) {
      case 0:
        return positions.left;
      case 1:
        return positions.center;
      case 2:
        return positions.right;
      default:
        return positions.left;
    }
  };

  // Animate all cards to their new positions
  const animateCarousel = () => {
    // Update active states immediately to trigger text animations
    const newActiveStates = gameCards.map((_, index) => {
      const position = getCardPosition(index);
      return position === positions.center;
    });
    setActiveStates(newActiveStates);

    cardRefs.current.forEach((cardRef, index) => {
      if (cardRef) {
        const position = getCardPosition(index);

        gsap.to(cardRef, {
          width: position.width,
          height: position.height,
          x: position.x,
          scale: position.scale,
          zIndex: position.zIndex,
          duration: TRANSITION_DURATION,
          ease: "power2.inOut",
        });
      }
    });
  };

  // Rotate to next card
  const rotateNext = () => {
    setCurrentRotation((prev) => (prev + 1) % gameCards.length);
  };

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const containerWidth = containerRef.current?.offsetWidth ?? window.innerWidth;
      const newPositions = getResponsivePositions(containerWidth);
      setPositions(newPositions);
      setIsMobileView(containerWidth <= 480);
    };

    // Set initial positions
    handleResize();

    // Add resize listener
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Trigger animation when rotation or positions change
  useEffect(() => {
    if (isMobileView) return;
    animateCarousel();
  }, [currentRotation, positions, isMobileView]);

  // Set up auto-rotation
  useEffect(() => {
    if (isMobileView) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(rotateNext, AUTO_ROTATE_INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isMobileView]);

  // Mobile stacking scroll animation - DISABLED
  // useEffect(() => {
  //   if (!isMobileView || !mobileSectionRef.current) return;

  //   const section = mobileSectionRef.current;
  //   const cards = mobileCardsRef.current.filter(Boolean);

  //   if (cards.length === 0) return;

  //   // Kill any existing ScrollTriggers on this section
  //   ScrollTrigger.getAll().forEach(trigger => {
  //     if (trigger.vars.trigger === section) {
  //       trigger.kill();
  //     }
  //   });

  //   // Set initial positions - cards start below except first one
  //   cards.forEach((card, index) => {
  //     if (card) {
  //       gsap.set(card, {
  //         position: 'absolute',
  //         top: 0,
  //         left: 0,
  //         width: '100%',
  //         height: '100%',
  //         zIndex: 10 + (index * 10), // 10, 20, 30 - later cards stack on top
  //         y: index === 0 ? 0 : '100%', // First card centered, others below
  //       });
  //     }
  //   });

  //   // Create the pinned scroll animation
  //   const tl = gsap.timeline({
  //     scrollTrigger: {
  //       trigger: section,
  //       start: 'top top',
  //       end: `+=${window.innerHeight * 3}`, // Enough duration for all cards to appear and hold
  //       pin: true,
  //       scrub: 1,
  //       anticipatePin: 1,
  //       pinSpacing: true,
  //       invalidateOnRefresh: true,
  //     }
  //   });

  //   // Card 2 animation - slide up from bottom
  //   if (cards[1]) {
  //     tl.to(cards[1],
  //       {
  //         y: 0, // Slide to center position
  //         duration: 1,
  //         ease: 'power2.inOut',
  //       },
  //       0 // Start immediately
  //     );
  //   }

  //   // Card 3 animation - slide up from bottom
  //   if (cards[2]) {
  //     tl.to(cards[2],
  //       {
  //         y: 0, // Slide to center position
  //         duration: 1,
  //         ease: 'power2.inOut',
  //       },
  //       1 // Start after card 2 animation
  //     );
  //   }

  //   // Hold final state with all cards visible
  //   tl.to({}, { duration: 1.5 }, 2);

  //   return () => {
  //     ScrollTrigger.getAll().forEach(trigger => {
  //       if (trigger.vars.trigger === section) {
  //         trigger.kill();
  //       }
  //     });
  //   };
  // }, [isMobileView]);

  return (
    <section
      className={isMobileView
        ? 'relative w-full h-auto overflow-hidden'
        : 'relative w-full py-12 sm:py-16 md:py-24 lg:py-32 xl:py-[200px] px-4 overflow-hidden'
      }
      style={isMobileView ? { isolation: 'isolate', zIndex: 1 } : undefined}
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/multihop/freepik__cinematic-aaa-video-game-background-scene-dark-and__66139.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black/80"></div>
      </div>

      {/* Blurry effect at top */}
      <div
        className="absolute top-0 left-0 right-0 h-[15px] sm:h-[100px] xl:h-[150px] pointer-events-none z-20"
        style={{
          background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0) 100%)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      />

      <div className={`max-w-[1440px] mx-auto relative z-10 ${isMobileView ? '' : ''}`}>
        {!isMobileView && (
          <h2 className="mb-6 sm:mb-8 md:mb-10 xl:mb-[36px] [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-white text-[42px] sm:text-[40px] md:text-[52px] lg:text-[64px] xl:text-[76px] text-center tracking-[0] leading-[1.13]"
          style={{
              fontFamily: "'Hitmarker Condensed Bold', sans-serif",
              fontWeight: 700,
            }}>
            Upcoming Games
          </h2>
        )}

        {/* Carousel Container */}
        <div className={`relative w-full flex items-end justify-center ${isMobileView ? 'h-auto' : 'h-auto sm:h-[380px] md:h-[420px] lg:h-[470px] xl:h-[488px]'}`}>
          <div ref={containerRef} className="relative w-full max-w-[1440px]" style={{ height: isMobileView ? 'auto' : '100%' }}>
            {isMobileView ? (
              <div
                ref={mobileSectionRef}
                className="relative w-full flex flex-col items-center justify-center px-4 py-12"
              >
                <h2 className="mb-8 [font-family:'Hitmarker_Condensed-Bold',Helvetica] font-bold text-white text-[42px] text-center tracking-[0] leading-[1.13] relative z-50"
                style={{
                    fontFamily: "'Hitmarker Condensed Bold', sans-serif",
                    fontWeight: 700,
                  }}>
                  Upcoming Games
                </h2>
                <div className="flex flex-col gap-6 items-center w-full max-w-[320px]">
                  {gameCards.map((card, index) => (
                    <div
                      key={`cta-mobile-${card.id}`}
                      ref={(el) => {
                        mobileCardsRef.current[index] = el;
                      }}
                      className="w-full"
                    >
                      <MobileImageCard
                        backgroundImage={card.frameImage}
                        title={card.title}
                        description={card.description}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              gameCards.map((card, index) => {
                const initialPosition = getCardPosition(index);
                return (
                  <div
                    key={card.id}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                      // Set initial position using GSAP on mount
                      if (el && !el.dataset.initialized) {
                        gsap.set(el, {
                          width: initialPosition.width,
                          height: initialPosition.height,
                          x: initialPosition.x,
                          scale: initialPosition.scale,
                          zIndex: initialPosition.zIndex,
                        });
                        el.dataset.initialized = 'true';
                      }
                    }}
                    className="absolute bottom-0 left-0"
                  >
                    <ImageCard
                      id={`cta-card-${card.id}`}
                      width="100%"
                      height="100%"
                      backgroundImage={card.frameImage}
                      title={card.title}
                      description={card.description}
                      isActive={activeStates[index]}
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
