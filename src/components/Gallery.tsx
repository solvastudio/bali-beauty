import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const IMAGES = [
  { id: 1, src: "/gallery/gallery-1.png", desktopHeight: "h-[654px]", mobileHeight: "h-[320px]" },
  { id: 2, src: "/gallery/gallery-1.png", desktopHeight: "h-[441px]", mobileHeight: "h-[240px]" },
  { id: 3, src: "/gallery/gallery-1.png", desktopHeight: "h-[765px]", mobileHeight: "h-[380px]" },
  { id: 4, src: "/gallery/gallery-1.png", desktopHeight: "h-[654px]", mobileHeight: "h-[320px]" },
];

export default function Gallery() {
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
      className="relative bg-brand-bg -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] overflow-hidden z-10 select-none"
      style={{
        height: isMounted && isDesktop ? `${1120 * scale}px` : "auto",
      }}
    >
      {/* ========================================================================= */}
      {/* DESKTOP VIEWPORT (>= lg) - Strictly 1:1 with Figma Coordinates, scaled */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "hidden lg:flex justify-center w-[calc(100%+100px)] lg:mx-[-50px] overflow-hidden relative h-[1120px] transition-all duration-1200 cubic-bezier(0.16, 1, 0.3, 1)",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        )}
        style={{
          height: `${1120 * scale}px`,
        }}
      >
        <div
          className="w-[1728px] h-[1120px] relative shrink-0"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
        >
          {/* Main Layout Container (Node 12:1061) */}
          <div
            className="absolute flex flex-col gap-[100px] items-center left-[-223px] top-[84px] w-[2174px]"
            data-node-id="12:1061"
          >
            {/* Header (Node 12:1062) */}
            <div
              className="[word-break:break-word] flex flex-col font-sans font-medium gap-[10px] items-center relative shrink-0 text-center w-[824px]"
              data-node-id="12:1062"
            >
              <p
                className="leading-[normal] relative shrink-0 text-[#b584ae] text-[20px] tracking-[-0.4px] uppercase w-full"
                data-node-id="12:1063"
              >
                gallery
              </p>
              <h2
                className="capitalize leading-[normal] relative shrink-0 text-brand-dark text-[40px] tracking-[-0.8px] w-full"
                data-node-id="12:1064"
              >
                <span>Setiap Detail, </span>
                <span className="font-accent italic text-[#524950]">Sebuah Cerita</span>
              </h2>
            </div>

            {/* Images (Node 12:1065) */}
            <div
              className="flex gap-[30px] items-start relative shrink-0 w-full"
              data-node-id="12:1065"
            >
              {IMAGES.map((img) => (
                <div
                  key={img.id}
                  className={cn(
                    "relative rounded-[20px] shrink-0 w-[521px] transition-all duration-700 ease-out hover:scale-[1.02] hover:shadow-xl",
                    img.desktopHeight
                  )}
                  style={{
                    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.05)",
                  }}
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
        <div className="w-full overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory flex gap-4 px-4 -mx-4 md:px-8 md:-mx-8">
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
      </div>
    </section>
  );
}
