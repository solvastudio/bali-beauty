import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export default function Products() {
  const [scale, setScale] = useState(1);
  const [isMounted, setIsMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    const container = carouselRef.current;
    if (container) {
      container.addEventListener("scroll", updateScrollState);
      updateScrollState();

      const observer = new ResizeObserver(() => {
        updateScrollState();
      });
      observer.observe(container);

      return () => {
        container.removeEventListener("scroll", updateScrollState);
        observer.disconnect();
      };
    }
  }, [isMounted]);

  const handleScroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const container = carouselRef.current;
      const cards = container.children;
      if (cards.length > 0) {
        const cardWidth = (cards[0] as HTMLElement).offsetWidth;
        const gap = 24; // gap-[24px] equivalent to gap-6
        const scrollAmount = direction === "left" ? -(cardWidth + gap) : (cardWidth + gap);
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative bg-brand-bg -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] overflow-hidden z-10 select-none text-left"
      style={{
        height: isMounted && isDesktop ? `${1290 * scale}px` : "auto",
      }}
    >
      {/* ========================================================================= */}
      {/* DESKTOP VIEWPORT (>= lg) - Strictly 1:1 with Figma Coordinates, scaled */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "hidden lg:flex justify-center w-[calc(100%+100px)] lg:mx-[-50px] overflow-hidden relative transition-all duration-1200 cubic-bezier(0.16, 1, 0.3, 1)",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        )}
        style={{
          height: `${1290 * scale}px`,
        }}
      >
        <div
          className="w-[1728px] h-[1290px] relative shrink-0"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
        >
          {/* Main Layout Container (Node 12:802) */}
          <div className="absolute flex flex-col gap-[100px] items-center left-[35px] top-[98px] w-[1657px]">
            
            {/* Header Block (Node 12:803) */}
            <div className="flex justify-between items-center w-[1637px] h-[169px] relative shrink-0">
              
              {/* Title & Headline (Node 12:804) */}
              <div className="flex flex-col font-sans font-medium gap-[10px] h-[169px] justify-between relative shrink-0 w-[652px]">
                <p className="leading-none text-[#b584ae] text-[20px] tracking-wider uppercase m-0">
                  our Products
                </p>
                <h2 className="capitalize text-brand-dark text-[40px] tracking-tight font-sans font-medium m-0 leading-tight">
                  Perawatan yang Tidak Berhenti di{" "}
                  <span className="font-accent font-medium text-[#524950] italic">
                    Salon
                  </span>
                </h2>
              </div>

              {/* Description & Button (Node 12:807) */}
              <div className="flex flex-col gap-[30px] items-start justify-end h-[169px] relative shrink-0 w-[616px]">
                <p className="font-sans font-medium leading-[34px] text-brand-dark text-[24px] tracking-tight m-0 capitalize">
                  Perawatan tidak berhenti saat kamu keluar dari salon. Produk pilihan kami dirancang untuk menjaga hasil treatment tetap maksimal, sehat, dan tahan lama.
                </p>
                <button className="border-2 border-brand-dark flex gap-[8px] h-[60px] items-center justify-center pl-[28px] pr-[24px] py-[14px] relative rounded-[30px] shadow-[0px_2px_6px_0px_rgba(181,132,174,0.08),0px_6px_16px_0px_rgba(181,132,174,0.12)] shrink-0 w-[249px] font-sans font-semibold text-brand-dark text-[16px] uppercase tracking-wider transition-all duration-300 hover:bg-brand-dark hover:text-white cursor-pointer group">
                  show products
                  <img
                    src="/products/arrow-dark.svg"
                    alt="arrow"
                    className="h-[16px] w-[16px] rotate-45 transition-transform duration-300 group-hover:invert group-hover:brightness-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>

            </div>

            {/* Products Cards Container (Node 12:812) - Aligned to items-start */}
            <div className="flex gap-[30px] items-start relative shrink-0">
              
              {/* Product Card 1: Loreal (Node 12:813) */}
              <div className="flex flex-col gap-[10px] items-start relative shrink-0 w-[470px] group/card">
                <div className="bg-[rgba(246,235,221,0.5)] flex h-[537px] items-center justify-center px-[76px] py-[82px] relative rounded-[20px] shrink-0 w-full overflow-hidden">
                  <div className="h-[355px] relative shrink-0 w-[300px] transition-transform duration-500 group-hover/card:scale-105">
                    <img
                      src="/products/loreal.png"
                      alt="Loreal"
                      className="absolute inset-0 object-contain size-full"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between relative shrink-0 w-full px-2 group/link">
                  <p className="capitalize font-sans font-medium text-brand-dark text-[24px] tracking-tight m-0">
                    Loreal
                  </p>
                  <button className="flex gap-[8px] h-[22px] items-center relative shrink-0 font-sans font-semibold text-brand-dark text-[14px] uppercase tracking-wider cursor-pointer hover:opacity-80 transition-all duration-350">
                    lihat detail
                    <img
                      src="/products/arrow-dark.svg"
                      alt="arrow"
                      className="h-[16px] w-[16px] rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </button>
                </div>
              </div>

              {/* Product Card 2: Kerastase - Best Seller (Node 12:821) */}
              <div className="flex flex-col gap-[20px] items-start relative shrink-0 w-[620px] group/card">
                <div className="bg-[rgba(246,235,221,0.5)] flex flex-col h-[622px] justify-between pb-[40px] pl-[20px] pr-[20px] pt-[20px] relative rounded-[20px] shrink-0 w-full overflow-hidden">
                  {/* Badge */}
                  <div className="bg-[#b584ae] border border-[#b584ae] flex h-[56px] items-center justify-center px-[36px] py-[12px] relative rounded-[28px] shrink-0 w-[190px]">
                    <p className="capitalize font-sans font-semibold text-brand-bg text-[24px] tracking-tight m-0 whitespace-nowrap">
                      Best Seller
                    </p>
                  </div>
                  {/* Product Image */}
                  <div className="h-[439px] relative shrink-0 w-full flex justify-center items-center">
                    <img
                      src="/products/kerastase.png"
                      alt="Kerastase"
                      className="object-contain max-h-[420px] transition-transform duration-500 group-hover/card:scale-105"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between relative shrink-0 w-full px-2 group/link">
                  <p className="capitalize font-sans font-medium text-brand-dark text-[32px] tracking-tight m-0">
                    Kerastase
                  </p>
                  <button className="flex gap-[8px] h-[22px] items-center relative shrink-0 font-sans font-semibold text-brand-dark text-[16px] uppercase tracking-wider cursor-pointer hover:opacity-80 transition-all duration-350">
                    lihat detail
                    <img
                      src="/products/arrow-dark.svg"
                      alt="arrow"
                      className="h-[16px] w-[16px] rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </button>
                </div>
              </div>

              {/* Product Card 3: Loreal (Node 12:832) */}
              <div className="flex flex-col gap-[10px] items-start relative shrink-0 w-[470px] group/card">
                <div className="bg-[rgba(246,235,221,0.5)] flex h-[537px] items-center justify-center px-[76px] py-[82px] relative rounded-[20px] shrink-0 w-full overflow-hidden">
                  <div className="h-[355px] relative shrink-0 w-[300px] transition-transform duration-500 group-hover/card:scale-105">
                    <img
                      src="/products/loreal.png"
                      alt="Loreal"
                      className="absolute inset-0 object-contain size-full"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between relative shrink-0 w-full px-2 group/link">
                  <p className="capitalize font-sans font-medium text-brand-dark text-[24px] tracking-tight m-0">
                    Loreal
                  </p>
                  <button className="flex gap-[8px] h-[22px] items-center relative shrink-0 font-sans font-semibold text-brand-dark text-[14px] uppercase tracking-wider cursor-pointer hover:opacity-80 transition-all duration-350">
                    lihat detail
                    <img
                      src="/products/arrow-dark.svg"
                      alt="arrow"
                      className="h-[16px] w-[16px] rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </button>
                </div>
              </div>

            </div>

            {/* Slider Navigation (Node 12:840) */}
            <div className="flex gap-[10px] items-center relative shrink-0">
              <button
                onClick={() => handleScroll("left")}
                disabled={!canScrollLeft}
                className={cn(
                  "w-[50px] h-[50px] rounded-full flex items-center justify-center transition-all active:scale-95 border-none",
                  canScrollLeft
                    ? "bg-[#B584AE] hover:bg-[#a2739c] cursor-pointer shadow-[0px_4px_10px_rgba(0,0,0,0.15)]"
                    : "bg-[#B584AE]/40 opacity-50 cursor-not-allowed"
                )}
                aria-label="Previous Product"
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
              <button
                onClick={() => handleScroll("right")}
                disabled={!canScrollRight}
                className={cn(
                  "w-[50px] h-[50px] rounded-full flex items-center justify-center transition-all active:scale-95 border-none",
                  canScrollRight
                    ? "bg-[#B584AE] hover:bg-[#a2739c] cursor-pointer shadow-[0px_4px_10px_rgba(0,0,0,0.15)]"
                    : "bg-[#B584AE]/40 opacity-50 cursor-not-allowed"
                )}
                aria-label="Next Product"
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
      </div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET VIEWPORTS (< lg) - Responsive Fluid Layout */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 py-16 md:py-24 lg:hidden transition-all duration-1200 cubic-bezier(0.16, 1, 0.3, 1)",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        {/* Header Block */}
        <div className="flex flex-col gap-4 w-full">
          <p className="font-sans font-semibold text-sm md:text-base text-[#b584ae] tracking-wider uppercase m-0">
            our Products
          </p>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 w-full">
            <h2 className="font-sans text-3xl sm:text-4xl font-medium text-brand-dark tracking-tight leading-tight m-0 capitalize max-w-xl">
              Perawatan yang Tidak Berhenti di{" "}
              <span className="font-accent font-medium text-[#524950] italic">
                Salon
              </span>
            </h2>
            <div className="flex flex-col gap-5 items-start max-w-xl md:max-w-md">
              <p className="font-sans font-medium text-base sm:text-lg leading-relaxed text-brand-dark/85 m-0">
                Perawatan tidak berhenti saat kamu keluar dari salon. Produk pilihan kami dirancang untuk menjaga hasil treatment tetap maksimal, sehat, dan tahan lama.
              </p>
              <button className="border-2 border-brand-dark flex gap-2 h-12 items-center justify-center px-6 rounded-full shadow-md font-sans font-semibold text-brand-dark text-sm uppercase tracking-wider transition-all duration-300 hover:bg-brand-dark hover:text-white cursor-pointer group">
                show products
                <img
                  src="/products/arrow-dark.svg"
                  alt="arrow"
                  className="h-4 w-4 rotate-45 transition-transform duration-300 group-hover:invert group-hover:brightness-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel / Swipe Container */}
        <div
          ref={carouselRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 w-full px-6 -mx-6 scrollbar-none py-4"
        >
          {/* Mobile Card 1: Loreal */}
          <div className="w-[280px] sm:w-[320px] shrink-0 snap-center flex flex-col gap-4 group/card">
            <div className="bg-[rgba(246,235,221,0.5)] flex h-[360px] sm:h-[400px] items-center justify-center p-8 relative rounded-2xl w-full overflow-hidden">
              <img
                src="/products/loreal.png"
                alt="Loreal"
                className="object-contain h-[240px] transition-transform duration-500 group-hover/card:scale-105"
              />
            </div>
            <div className="flex items-center justify-between w-full px-1 group/link">
              <p className="capitalize font-sans font-medium text-brand-dark text-lg sm:text-xl m-0">
                Loreal
              </p>
              <button className="flex gap-2 items-center font-sans font-semibold text-brand-dark text-xs sm:text-sm uppercase tracking-wider cursor-pointer hover:opacity-85">
                lihat detail
                <img
                  src="/products/arrow-dark.svg"
                  alt="arrow"
                  className="h-3.5 w-3.5 rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </button>
            </div>
          </div>

          {/* Mobile Card 2: Kerastase - Best Seller */}
          <div className="w-[300px] sm:w-[360px] shrink-0 snap-center flex flex-col gap-4 group/card">
            <div className="bg-[rgba(246,235,221,0.5)] flex flex-col h-[380px] sm:h-[420px] justify-between p-5 relative rounded-2xl w-full overflow-hidden">
              {/* Badge */}
              <div className="bg-[#b584ae] border border-[#b584ae] flex h-8 items-center justify-center px-4 py-1 relative rounded-full self-start">
                <p className="capitalize font-sans font-bold text-brand-bg text-xs tracking-tight m-0 whitespace-nowrap">
                  Best Seller
                </p>
              </div>
              {/* Product Image */}
              <div className="h-[280px] w-full flex justify-center items-center mb-2">
                <img
                  src="/products/kerastase.png"
                  alt="Kerastase"
                  className="object-contain h-full transition-transform duration-500 group-hover/card:scale-105"
                />
              </div>
            </div>
            <div className="flex items-center justify-between w-full px-1 group/link">
              <p className="capitalize font-sans font-medium text-brand-dark text-xl sm:text-2xl m-0">
                Kerastase
              </p>
              <button className="flex gap-2 items-center font-sans font-semibold text-brand-dark text-xs sm:text-sm uppercase tracking-wider cursor-pointer hover:opacity-85">
                lihat detail
                <img
                  src="/products/arrow-dark.svg"
                  alt="arrow"
                  className="h-3.5 w-3.5 rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </button>
            </div>
          </div>

          {/* Mobile Card 3: Loreal */}
          <div className="w-[280px] sm:w-[320px] shrink-0 snap-center flex flex-col gap-4 group/card">
            <div className="bg-[rgba(246,235,221,0.5)] flex h-[360px] sm:h-[400px] items-center justify-center p-8 relative rounded-2xl w-full overflow-hidden">
              <img
                src="/products/loreal.png"
                alt="Loreal"
                className="object-contain h-[240px] transition-transform duration-500 group-hover/card:scale-105"
              />
            </div>
            <div className="flex items-center justify-between w-full px-1 group/link">
              <p className="capitalize font-sans font-medium text-brand-dark text-lg sm:text-xl m-0">
                Loreal
              </p>
              <button className="flex gap-2 items-center font-sans font-semibold text-brand-dark text-xs sm:text-sm uppercase tracking-wider cursor-pointer hover:opacity-85">
                lihat detail
                <img
                  src="/products/arrow-dark.svg"
                  alt="arrow"
                  className="h-3.5 w-3.5 rotate-45 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Slider Navigation for Mobile */}
        <div className="flex gap-4 items-center justify-center mt-2">
          <button
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center transition-all border-none",
              canScrollLeft
                ? "bg-[#B584AE] active:bg-[#a2739c] cursor-pointer shadow-[0px_2px_6px_rgba(0,0,0,0.15)]"
                : "bg-[#B584AE]/20 opacity-40 cursor-not-allowed"
            )}
            aria-label="Previous Product"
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
          <button
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center transition-all border-none",
              canScrollRight
                ? "bg-[#B584AE] active:bg-[#a2739c] cursor-pointer shadow-[0px_2px_6px_rgba(0,0,0,0.15)]"
                : "bg-[#B584AE]/20 opacity-40 cursor-not-allowed"
            )}
            aria-label="Next Product"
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
    </section>
  );
}
