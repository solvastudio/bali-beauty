import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { SliderNavButton } from "./ui/SliderNavButton";

const IMAGES = [
  { id: 1, src: "/gallery/gallery-1.png", desktopHeight: "h-[654px]", mobileHeight: "h-[320px]" },
  { id: 2, src: "/gallery/gallery-1.png", desktopHeight: "h-[441px]", mobileHeight: "h-[220px]" },
  { id: 3, src: "/gallery/gallery-1.png", desktopHeight: "h-[809px]", mobileHeight: "h-[400px]" },
  { id: 4, src: "/gallery/gallery-1.png", desktopHeight: "h-[654px]", mobileHeight: "h-[320px]" },
  { id: 5, src: "/gallery/gallery-1.png", desktopHeight: "h-[654px]", mobileHeight: "h-[320px]" },
  { id: 6, src: "/gallery/gallery-1.png", desktopHeight: "h-[441px]", mobileHeight: "h-[220px]" },
  { id: 7, src: "/gallery/gallery-1.png", desktopHeight: "h-[809px]", mobileHeight: "h-[400px]" },
  { id: 8, src: "/gallery/gallery-1.png", desktopHeight: "h-[654px]", mobileHeight: "h-[320px]" },
];

export default function Gallery() {
  const [scale, setScale] = useState(1);
  const [isMounted, setIsMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollState = () => {
    if (galleryRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = galleryRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    const container = galleryRef.current;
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
    if (galleryRef.current) {
      const container = galleryRef.current;
      const cards = container.children;
      if (cards.length > 0) {
        const cardWidth = (cards[0] as HTMLElement).offsetWidth;
        const gap = 16; // gap-4
        const scrollAmount = direction === "left" ? -(cardWidth + gap) : (cardWidth + gap);
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  const handleDesktopScroll = (direction: "left" | "right") => {
    if (direction === "left") {
      setActiveIndex((prev) => Math.max(0, prev - 1));
    } else {
      setActiveIndex((prev) => Math.min(4, prev + 1));
    }
  };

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

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-brand-bg -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] overflow-hidden z-10 select-none animate-fadeIn"
      style={{
        height: isMounted && isDesktop ? `${1200 * scale}px` : "auto",
      }}
    >
      {/* ========================================================================= */}
      {/* DESKTOP VIEWPORT (>= lg) - Strictly 1:1 with Figma Coordinates, scaled */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "hidden lg:flex justify-center w-[calc(100%+100px)] lg:mx-[-50px] overflow-hidden relative h-[1200px] transition-all duration-1000 ease-out",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        )}
        style={{
          height: `${1200 * scale}px`,
        }}
      >
        <div
          className="w-[1728px] h-[1200px] relative shrink-0"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
        >
          {/* Main Layout Container (Node 168:1490) */}
          <div
            className="absolute flex flex-col gap-[60px] items-center left-0 right-0 top-[84px] w-[1728px]"
            data-node-id="168:1490"
          >
            {/* Header (Node 168:1491) */}
            <div
              className="[word-break:break-word] flex flex-col font-sans font-medium gap-[10px] items-center relative shrink-0 text-center w-[824px]"
              data-node-id="168:1491"
            >
              <p
                className="leading-[normal] relative shrink-0 text-[#b584ae] text-[20px] tracking-[-0.4px] uppercase w-full"
                data-node-id="168:1492"
              >
                gallery
              </p>
              <h2
                className="capitalize leading-[normal] relative shrink-0 text-brand-dark text-[40px] tracking-[-0.8px] w-full font-sans font-medium"
                data-node-id="168:1493"
              >
                <span>Setiap Detail, </span>
                <span className="font-accent italic text-[#524950]">Sebuah Cerita</span>
              </h2>
            </div>

            {/* Gallery Images Row Container (Window viewport) */}
            <div className="relative w-full h-[809px] overflow-hidden">
              {/* Sliding Images Wrapper */}
              <div
                className="absolute flex gap-[30px] items-start transition-transform duration-500 ease-in-out w-[4378px]"
                style={{
                  transform: `translateX(-${activeIndex * 551}px)`,
                  left: "-223px",
                }}
                data-node-id="168:1494"
              >
                {IMAGES.map((img, idx) => (
                  <div
                    key={img.id}
                    className={cn(
                      "relative rounded-[20px] shrink-0 w-[521px] transition-all duration-700 ease-out hover:scale-[1.02] hover:shadow-xl overflow-hidden",
                      img.desktopHeight
                    )}
                    style={{
                      boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.05)",
                    }}
                    data-node-id={
                      idx === 0 ? "168:1495" :
                      idx === 1 ? "168:1496" :
                      idx === 2 ? "168:1497" :
                      idx === 3 ? "168:1498" :
                      idx === 4 ? "168:1500" :
                      idx === 5 ? "168:1501" :
                      idx === 6 ? "168:1502" :
                      idx === 7 ? "168:1503" : undefined
                    }
                  >
                    <img
                      alt={`Bali Beauty Gallery ${img.id}`}
                      className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"
                      src={img.src}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Navigation */}
            <div className="flex gap-[10px] items-center relative shrink-0">
              <SliderNavButton direction="left" variant="desktop" onClick={() => handleDesktopScroll("left")} disabled={activeIndex === 0} />
              <SliderNavButton direction="right" variant="desktop" onClick={() => handleDesktopScroll("right")} disabled={activeIndex === 4} />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE/TABLET VIEWPORT (< lg) - Responsive flow layout */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "lg:hidden flex flex-col gap-8 pt-16 pb-28 transition-all duration-1000 ease-out",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        {/* Header Block */}
        <div className="flex flex-col gap-2 items-center text-center">
          <p className="font-sans font-medium text-[#b584ae] text-sm md:text-base tracking-[-0.4px] uppercase">
            gallery
          </p>
          <h2 className="capitalize text-brand-dark text-2xl md:text-3xl tracking-[-0.8px] font-sans font-medium">
            <span>Setiap Detail, </span>
            <span className="font-accent italic text-[#524950]">Sebuah Cerita</span>
          </h2>
        </div>

        {/* Scrollable Images Container */}
        <div
          ref={galleryRef}
          className="w-full overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory flex gap-4 px-4 -mx-4 md:px-8 md:-mx-8"
        >
          {IMAGES.map((img) => (
            <div
              key={img.id}
              className={cn(
                "relative rounded-[16px] shrink-0 snap-center w-[260px] md:w-[320px] overflow-hidden shadow-md",
                img.mobileHeight
              )}
            >
              <img
                src={img.src}
                alt={`Bali Beauty Gallery ${img.id}`}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>
          ))}
        </div>

        {/* Slider Navigation for Mobile */}
        <div className="flex gap-4 items-center justify-center mt-2">
          <SliderNavButton direction="left" variant="mobile" onClick={() => handleScroll("left")} disabled={!canScrollLeft} />
          <SliderNavButton direction="right" variant="mobile" onClick={() => handleScroll("right")} disabled={!canScrollRight} />
        </div>
      </div>
    </section>
  );
}
