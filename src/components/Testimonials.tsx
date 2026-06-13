import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TestimonialItem {
  id: number;
  quote: string;
  name: string;
  image: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    quote: "Pelayanannya benar-benar detail dan profesional. Rambutku terasa jauh lebih sehat dan hasilnya sesuai banget sama yang aku mau. Tempatnya juga nyaman banget.",
    name: "Cempaka Tjandra",
    image: "/testimonials/profile1.png",
  },
  {
    id: 2,
    quote: "Tempatnya sangat bersih dan estetik, pelayanannya ramah sekali. Hair stylist-nya sangat teliti dalam memotong dan menata rambut saya. Sangat recommended!",
    name: "Dian Sastrowardoyo",
    image: "/testimonials/profile2.png",
  },
  {
    id: 3,
    quote: "Perawatan hair spa di sini luar biasa relaks. Produk yang digunakan berkualitas tinggi dan wanginya tahan lama. Pasti akan kembali lagi bulan depan.",
    name: "Rania Amanda",
    image: "/testimonials/profile2.png", // Reusing profile2 for visual consistency
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const [isMounted, setIsMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => {
      const isLg = window.innerWidth >= 1024;
      setIsDesktop(isLg);
      if (isLg) {
        // Scale proportionally to fit 1728px width cleanly
        setScale(Math.min(1, window.innerWidth / 1728));
      } else {
        setScale(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  const canPrev = activeIndex > 0;
  const canNext = activeIndex < TESTIMONIALS.length - 1;

  const handleNext = () => {
    if (canNext) {
      setActiveIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (canPrev) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  // Mobile Touch Gestures
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative bg-brand-bg -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] overflow-hidden z-10"
      style={{
        height: isMounted && isDesktop ? `${1110 * scale}px` : "auto",
      }}
    >
      {/* ========================================================================= */}
      {/* DESKTOP VIEWPORT (>= lg) - Strictly 1:1 with Figma Coordinates, scaled */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "hidden lg:flex justify-center w-[calc(100%+100px)] lg:mx-[-50px] overflow-hidden relative transition-all duration-1000 ease-out z-10",
          isVisible && isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        )}
        style={{
          height: `${1110 * scale}px`,
          display: isMounted && isDesktop ? "flex" : "none",
        }}
      >
        <div
          className="w-[1728px] h-[1110px] relative shrink-0 select-none"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
          data-node-id="12:899"
        >
          {/* Header Title Section (Node 12:900) */}
          <div
            className="absolute flex flex-col font-sans font-medium gap-[5px] items-start left-[53px] top-[92px] w-[652px]"
            data-node-id="12:900"
          >
            <p
              className="leading-[normal] relative shrink-0 text-[#b584ae] text-[20px] tracking-[-0.4px] uppercase w-full m-0"
              data-node-id="12:901"
            >
              Testimonials
            </p>
            <h2
              className="capitalize leading-[normal] relative shrink-0 text-[#090909] text-[40px] tracking-[-0.8px] w-full m-0 font-sans font-medium"
              data-node-id="12:902"
            >
              Pengalaman Nyata,{" "}
              <span className="font-accent italic text-[#524950]">
                Hasil yang Terasa
              </span>
            </h2>
          </div>

          {/* Sliding Cards Container */}
          <div
            className="absolute top-[299px] h-[546px] w-[3000px] transition-transform duration-500 ease-in-out flex gap-[29px]"
            style={{
              transform: `translateX(-${activeIndex * 737}px)`,
              left: "53px",
            }}
          >
            {TESTIMONIALS.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "w-[708px] h-[546px] rounded-[20px] shrink-0 relative transition-all duration-500 ease-in-out p-[38px] flex flex-col justify-between shadow-[0px_4px_30px_rgba(0,0,0,0.02)]",
                    isActive
                      ? "bg-[#524950] text-white"
                      : "bg-[rgba(246,235,221,0.5)] text-brand-dark"
                  )}
                  data-node-id={
                    index === 0 ? "12:903" : index === 1 ? "12:904" : "12:905"
                  }
                >
                  {/* Quote Icon */}
                  <div className="w-[90px] h-[90px] relative shrink-0">
                    <img
                      alt="Quote Icon"
                      className="absolute inset-0 object-contain size-full pointer-events-none"
                      src={
                        isActive
                          ? "/testimonials/quote-white.png"
                          : "/testimonials/quote-dark.png"
                      }
                    />
                  </div>

                  {/* Testimonial Text */}
                  <p
                    className="capitalize font-sans font-bold leading-tight text-[32px] m-0 w-full"
                    style={{
                      wordBreak: "break-word",
                    }}
                  >
                    {item.quote}
                  </p>

                  {/* Author Block */}
                  <div className="flex gap-[9px] items-center relative shrink-0">
                    <div className="relative shrink-0 w-[90px] h-[90px] rounded-full overflow-hidden">
                      <img
                        alt={item.name}
                        className="absolute inset-0 object-cover size-full pointer-events-none"
                        src={item.image}
                      />
                    </div>
                    <div className="flex flex-col items-start relative shrink-0 w-[330px]">
                      <p className="capitalize font-sans font-bold leading-tight text-[24px] m-0 w-full">
                        {item.name}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Track Indicator Line */}
          <div className="absolute left-[53px] top-[906px] w-[1622px] h-[2px] bg-[#B584AE]/15" />

          {/* Active Progress Bar segment */}
          <div
            className="absolute h-[2px] bg-[#b584ae] transition-all duration-500 ease-in-out"
            style={{
              left: `${53 + activeIndex * 737}px`,
              width: "708px",
            }}
          />

          {/* Navigation Controls (Node 12:930) */}
          <div
            className="absolute flex gap-[10px] items-center left-[53px] top-[967px]"
            data-node-id="12:930"
          >
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              disabled={!canPrev}
              className={cn(
                "w-[50px] h-[50px] rounded-full flex items-center justify-center transition-all active:scale-95",
                canPrev
                  ? "bg-[#B584AE] hover:bg-[#a2739c] cursor-pointer shadow-[0px_4px_10px_rgba(0,0,0,0.15)]"
                  : "bg-[#B584AE]/40 opacity-50 cursor-not-allowed"
              )}
              aria-label="Previous Testimonial"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F6EBDD"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              disabled={!canNext}
              className={cn(
                "w-[50px] h-[50px] rounded-full flex items-center justify-center transition-all active:scale-95",
                canNext
                  ? "bg-[#B584AE] hover:bg-[#a2739c] cursor-pointer shadow-[0px_4px_10px_rgba(0,0,0,0.15)]"
                  : "bg-[#B584AE]/40 opacity-50 cursor-not-allowed"
              )}
              aria-label="Next Testimonial"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F6EBDD"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET VIEWPORTS (< lg) - Swipeable Slider Layout */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "relative z-10 w-full py-16 md:py-24 lg:hidden flex flex-col gap-10 transition-all duration-1000 ease-out",
          isVisible && !isDesktop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
        style={{
          display: isMounted && isDesktop ? "none" : "flex",
        }}
      >
        {/* Title */}
        <div className="flex flex-col gap-1 items-start w-full">
          <p className="text-[#b584ae] text-sm md:text-base tracking-wider uppercase font-sans font-semibold m-0">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl text-[#090909] font-sans font-medium tracking-tight leading-tight m-0">
            Pengalaman Nyata,{" "}
            <span className="font-accent italic text-[#524950] block sm:inline">
              Hasil yang Terasa
            </span>
          </h2>
        </div>

        {/* Swipeable container using touch translate */}
        <div 
          className="w-full overflow-hidden relative"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
            }}
          >
            {TESTIMONIALS.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <div key={item.id} className="w-full shrink-0 px-1">
                  <div
                    className={cn(
                      "w-full rounded-2xl p-6 sm:p-10 flex flex-col gap-8 shadow-md min-h-[380px] justify-between transition-colors duration-500",
                      isActive
                        ? "bg-[#524950] text-white"
                        : "bg-[rgba(246,235,221,0.5)] text-brand-dark"
                    )}
                  >
                    {/* Quote Icon */}
                    <div className="w-12 h-12 relative shrink-0">
                      <img
                        alt="Quote Icon"
                        className="object-contain size-full"
                        src={
                          isActive
                            ? "/testimonials/quote-white.png"
                            : "/testimonials/quote-dark.png"
                        }
                      />
                    </div>

                    {/* Content */}
                    <p className="font-sans font-bold text-lg sm:text-2xl leading-snug m-0">
                      {item.quote}
                    </p>

                    {/* Author info */}
                    <div className="flex gap-4 items-center">
                      <img
                        alt={item.name}
                        className="w-12 h-12 rounded-full object-cover shrink-0"
                        src={item.image}
                      />
                      <p className="font-sans font-bold text-base sm:text-lg m-0">
                        {item.name}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer controls & line */}
        <div className="flex flex-col gap-6 w-full">
          {/* Progress Bar Track */}
          <div className="w-full h-[2px] bg-[#B584AE]/15 relative">
            <div
              className="absolute h-full bg-[#b584ae] transition-all duration-500 ease-in-out"
              style={{
                left: `${(activeIndex / TESTIMONIALS.length) * 100}%`,
                width: `${100 / TESTIMONIALS.length}%`,
              }}
            />
          </div>

          {/* Navigation Controls */}
          <div className="flex gap-4 items-center">
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              disabled={!canPrev}
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                canPrev
                  ? "bg-[#B584AE] active:bg-[#a2739c] cursor-pointer shadow-[0px_2px_6px_rgba(0,0,0,0.15)]"
                  : "bg-[#B584AE]/20 opacity-40 cursor-not-allowed"
              )}
              aria-label="Previous Testimonial"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F6EBDD"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              disabled={!canNext}
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                canNext
                  ? "bg-[#B584AE] active:bg-[#a2739c] cursor-pointer shadow-[0px_2px_6px_rgba(0,0,0,0.15)]"
                  : "bg-[#B584AE]/20 opacity-40 cursor-not-allowed"
              )}
              aria-label="Next Testimonial"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F6EBDD"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
