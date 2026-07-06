import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { BeliProdukButton } from "./ui/BeliProdukButton";
import { SliderNavButton } from "./ui/SliderNavButton";

const products = [
  { id: 1, name: "Diosys", image: "/products/diosys.png", type: "diosys" },
  { id: 2, name: "Inaura", image: "/products/inaura.png", type: "inaura" },
  { id: 3, name: "Loreal", image: "/products/loreal-new.png", type: "loreal" },
  { id: 4, name: "CBD", image: "/products/cbd.png", type: "cbd" },
  { id: 5, name: "Matrix", image: "/products/matrix.png", type: "matrix" },
  { id: 6, name: "elljo", image: "/products/elljo.png", type: "elljo" },
];

export default function Products() {
  const [scale, setScale] = useState(1);
  const [isMounted, setIsMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(2); // Default to Loreal (index 2)

  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.1 },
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
  const [mobileCanScrollLeft, setMobileCanScrollLeft] = useState(false);
  const [mobileCanScrollRight, setMobileCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const container = isDesktop
      ? carouselRef.current
      : mobileCarouselRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      if (isDesktop) {
        setCanScrollLeft(scrollLeft > 5);
        setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);

        // Calculate which card is closest to the horizontal center of the viewport
        const children = Array.from(container.children) as HTMLElement[];
        if (children.length > 0) {
          const containerCenter = scrollLeft + clientWidth / 2;
          let closestIndex = 2; // Default starting index
          let closestDistance = Infinity;

          children.forEach((child, index) => {
            const childCenter = child.offsetLeft + child.clientWidth / 2;
            const distance = Math.abs(containerCenter - childCenter);
            if (distance < closestDistance) {
              closestDistance = distance;
              closestIndex = index;
            }
          });
          setFocusedIndex(closestIndex);
        }
      } else {
        setMobileCanScrollLeft(scrollLeft > 5);
        setMobileCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
      }
    }
  };

  useEffect(() => {
    if (!isMounted) return;
    const container = isDesktop ? carouselRef.current : mobileCarouselRef.current;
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
  }, [isMounted, isDesktop]);

  // Center on Loreal (index 2) on mount for desktop
  useEffect(() => {
    if (isMounted && isDesktop && carouselRef.current) {
      setTimeout(() => {
        if (carouselRef.current) {
          const container = carouselRef.current;
          const children = Array.from(container.children) as HTMLElement[];
          if (children[2]) {
            const targetChild = children[2];
            const targetScrollLeft =
              targetChild.offsetLeft -
              container.clientWidth / 2 +
              targetChild.clientWidth / 2;
            container.scrollLeft = targetScrollLeft;
            setFocusedIndex(2);
            updateScrollState();
          }
        }
      }, 100);
    }
  }, [isMounted, isDesktop]);

  const handleScroll = (direction: "left" | "right") => {
    if (isDesktop) {
      if (carouselRef.current) {
        const container = carouselRef.current;
        const children = Array.from(container.children) as HTMLElement[];
        const nextIndex =
          direction === "left" ? focusedIndex - 1 : focusedIndex + 1;

        if (nextIndex >= 0 && nextIndex < children.length) {
          const targetChild = children[nextIndex];
          const targetScrollLeft =
            targetChild.offsetLeft -
            container.clientWidth / 2 +
            targetChild.clientWidth / 2;
          container.scrollTo({ left: targetScrollLeft, behavior: "smooth" });
        }
      }
    } else {
      if (mobileCarouselRef.current) {
        const container = mobileCarouselRef.current;
        const scrollAmount = 320;
        const destination = direction === "left" ? -scrollAmount : scrollAmount;
        container.scrollBy({ left: destination, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative bg-brand-bg -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] overflow-hidden z-10 select-none text-left py-16"
      
    >
      {/* ========================================================================= */}
      {/* DESKTOP VIEWPORT (>= lg) - Strictly 1:1 with Figma Coordinates, scaled */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "hidden lg:flex justify-center w-[calc(100%+100px)] lg:mx-[-50px]  relative transition-all duration-1200 cubic-bezier(0.16, 1, 0.3, 1) z-10",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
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
          {/* Main Layout Container (Node 168:1177) */}
          <div className="absolute flex flex-col gap-[100px] items-center left-[45px] top-[60px] w-[1637px]">
            {/* Header Block (Node 168:1178) */}
            <div className="flex gap-[389px] h-[169px] items-center relative shrink-0 w-[1637px]">
              {/* Title & Headline (Node 168:1179) */}
              <div className="[word-break:break-word] flex flex-col font-sans font-medium gap-[10px] justify-between relative shrink-0 w-[652px]">
                <p className="leading-[normal] text-[#b584ae] text-[20px] tracking-[-0.4px] uppercase m-0">
                  our Products
                </p>
                <h2 className="capitalize text-brand-dark text-[40px] tracking-[-0.8px] font-sans font-medium m-0 leading-tight">
                  Produk yang Kami{" "}
                  <span className="font-accent italic text-[#524950]">
                    Gunakan
                  </span>
                </h2>
              </div>

              {/* Description & Button (Node 168:1182) */}
              <div className="flex flex-col gap-[30px] items-start justify-end h-[169px] relative shrink-0 w-[616px]">
                <p className="[word-break:break-word] capitalize font-sans font-normal leading-[normal] text-brand-dark text-[24px] tracking-[-0.48px] m-0">
                  Produk profesional yang kami gunakan di salon kini bisa Anda
                  miliki untuk perawatan terbaik di rumah.
                </p>
                <BeliProdukButton variant="desktop" />
              </div>
            </div>

            {/* Slider Container (Node 168:1187 & Node 161:834) */}
            <div
              ref={carouselRef}
              className="flex gap-[30px] items-start w-[1637px] overflow-x-auto scrollbar-none snap-x snap-mandatory py-4 h-[710px]"
              style={{ scrollBehavior: "smooth" }}
            >
              {products.map((product, index) => {
                const isFocused = index === focusedIndex;
                return (
                  <div
                    key={product.id}
                    className={cn(
                      "flex flex-col gap-[10px] items-start relative shrink-0 transition-all duration-500 snap-center",
                      isFocused ? "w-[620px]" : "w-[470px]",
                    )}
                  >
                    <div
                      className={cn(
                        "bg-[rgba(246,235,221,0.5)] flex items-center justify-center relative rounded-[20px] shrink-0 w-full overflow-hidden transition-all duration-500",
                        isFocused
                          ? "h-[622px] pb-[50px] pl-[19px] pr-[25px] pt-[15px]"
                          : "h-[458px] p-[80px]",
                      )}
                    >
                      <div
                        className={cn(
                          "relative shrink-0 transition-all duration-500",
                          isFocused
                            ? "size-[607px]"
                            : product.type === "matrix"
                              ? "h-[82px] w-[302px]"
                              : "size-[310px]",
                        )}
                      >
                        <img
                          alt={product.name}
                          className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                          src={product.image}
                        />
                      </div>
                    </div>
                    <p
                      className={cn(
                        "[word-break:break-word] capitalize font-sans font-medium leading-[normal] text-brand-dark transition-all duration-500",
                        isFocused
                          ? "text-[32px] tracking-[-0.64px]"
                          : "text-[24px] tracking-[-0.48px]",
                      )}
                    >
                      {product.name}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Slider Navigation (Node 168:1201) */}
            <div className="drop-shadow-[0px_2px_2px_rgba(26,25,29,0.1)] flex gap-[10px] items-center relative shrink-0">
              <SliderNavButton
                direction="left"
                variant="desktop"
                onClick={() => handleScroll("left")}
                disabled={!canScrollLeft}
              />
              <SliderNavButton
                direction="right"
                variant="desktop"
                onClick={() => handleScroll("right")}
                disabled={!canScrollRight}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET VIEWPORTS (< lg) - Responsive Fluid Layout */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 lg:hidden transition-all duration-1200 cubic-bezier(0.16, 1, 0.3, 1)",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        )}
      >
        {/* Header Block */}
        <div className="flex flex-col gap-4 w-full">
          <p className="font-sans font-semibold text-sm md:text-base text-[#b584ae] tracking-wider uppercase m-0">
            our Products
          </p>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 w-full">
            <h2 className="font-sans text-3xl sm:text-4xl font-medium text-brand-dark tracking-tight leading-tight m-0 capitalize max-w-xl">
              Produk yang Kami{" "}
              <span className="font-accent font-medium text-[#524950] italic">
                Gunakan
              </span>
            </h2>
            <div className="flex flex-col gap-5 items-start max-w-xl md:max-w-md">
              <p className="font-sans font-medium text-base sm:text-lg leading-relaxed text-brand-dark/85 m-0">
                Produk profesional yang kami gunakan di salon kini bisa Anda
                miliki untuk perawatan terbaik di rumah.
              </p>
              <BeliProdukButton variant="mobile" />
            </div>
          </div>
        </div>

        {/* Carousel / Swipe Container */}
        <div
          ref={mobileCarouselRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 w-full px-6 -mx-6 scrollbar-none py-4"
        >
          {products.map((product) => {
            return (
              <div
                key={product.id}
                className="shrink-0 snap-center flex flex-col gap-4 group/card w-[280px] sm:w-[320px]"
              >
                <div className="bg-[rgba(246,235,221,0.5)] flex items-center justify-center relative rounded-2xl w-full overflow-hidden transition-all duration-500 h-[360px] sm:h-[400px] p-8">
                  <div
                    className={cn(
                      "relative transition-transform duration-500 group-hover/card:scale-105",
                      product.type === "matrix"
                        ? "h-[60px] w-[220px]"
                        : "h-[240px] w-[240px]",
                    )}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="object-contain size-full max-h-full"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between w-full px-1">
                  <p className="capitalize font-sans font-medium text-brand-dark m-0 text-lg sm:text-xl">
                    {product.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slider Navigation for Mobile */}
        <div className="flex gap-4 items-center justify-center mt-2">
          <SliderNavButton
            direction="left"
            variant="mobile"
            onClick={() => handleScroll("left")}
            disabled={!mobileCanScrollLeft}
          />
          <SliderNavButton
            direction="right"
            variant="mobile"
            onClick={() => handleScroll("right")}
            disabled={!mobileCanScrollRight}
          />
        </div>
      </div>
    </section>
  );
}
