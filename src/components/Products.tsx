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
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(2); // Default to Loreal (index 2)

  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);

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
      observer.disconnect();
    };
  }, []);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const container = carouselRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);

      const isLg = window.innerWidth >= 1024;
      if (isLg) {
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
      }
    }
  };

  useEffect(() => {
    if (!isMounted) return;
    const container = carouselRef.current;
    if (container) {
      container.addEventListener("scroll", updateScrollState);
      updateScrollState();

      const observer = new ResizeObserver(() => {
        updateScrollState();
      });
      observer.observe(container);

      const handleResize = () => {
        updateScrollState();
      };
      window.addEventListener("resize", handleResize);

      return () => {
        container.removeEventListener("scroll", updateScrollState);
        observer.disconnect();
        window.removeEventListener("resize", handleResize);
      };
    }
  }, [isMounted]);

  // Center on Loreal (index 2) on mount for desktop
  useEffect(() => {
    const isLg = window.innerWidth >= 1024;
    if (isMounted && isLg && carouselRef.current) {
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
  }, [isMounted]);

  const handleScroll = (direction: "left" | "right") => {
    const isLg = window.innerWidth >= 1024;
    if (isLg) {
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
      if (carouselRef.current) {
        const container = carouselRef.current;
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
      <div
        className={cn(
          "relative w-full max-w-[1637px] mx-auto flex flex-col gap-10 lg:gap-[100px] items-center transition-all duration-1200 cubic-bezier(0.16, 1, 0.3, 1) z-10",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
        )}
      >
        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 lg:gap-[389px] w-full">
          {/* Title & Headline */}
          <div className="flex flex-col gap-[10px] justify-between max-w-[652px]">
            <p className="font-sans font-semibold text-sm md:text-base lg:text-[20px] text-[#b584ae] tracking-wider uppercase m-0">
              our Products
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-[40px] text-brand-dark tracking-tight leading-tight m-0 capitalize">
              Produk yang Kami{" "}
              <span className="font-accent italic text-[#524950]">Gunakan</span>
            </h2>
          </div>

          {/* Description & Button */}
          <div className="flex flex-col gap-5 lg:gap-[30px] items-start justify-end max-w-xl lg:max-w-[616px]">
            <p className="font-sans text-base lg:text-[24px] leading-relaxed lg:leading-[normal] text-brand-dark/85 lg:text-brand-dark m-0 capitalize">
              Produk profesional yang kami gunakan di salon kini bisa Anda miliki untuk perawatan terbaik di rumah.
            </p>
            <div className="hidden lg:block">
              <BeliProdukButton variant="desktop" />
            </div>
            <div className="block lg:hidden">
              <BeliProdukButton variant="mobile" />
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={carouselRef}
          className="flex gap-6 lg:gap-[30px] items-start w-full overflow-x-auto scrollbar-none snap-x snap-mandatory py-4 h-[480px] sm:h-[520px] lg:h-[710px] px-6 lg:px-0 -mx-6 lg:mx-0"
          style={{ scrollBehavior: "smooth" }}
        >
          {products.map((product, index) => {
            const isFocused = index === focusedIndex;
            return (
              <div
                key={product.id}
                className={cn(
                  "flex flex-col gap-[10px] items-start relative shrink-0 transition-all duration-500 snap-center",
                  "w-[280px] sm:w-[320px] lg:w-[470px]",
                  isFocused && "lg:w-[620px]",
                )}
              >
                <div
                  className={cn(
                    "bg-[rgba(246,235,221,0.5)] flex items-center justify-center relative rounded-2xl w-full overflow-hidden transition-all duration-500",
                    "h-[360px] sm:h-[400px] p-8 lg:h-[458px] lg:p-[80px]",
                    isFocused && "lg:h-[622px] lg:pb-[50px] lg:pl-[19px] lg:pr-[25px] lg:pt-[15px]",
                  )}
                >
                  <div
                    className={cn(
                      "relative shrink-0 transition-all duration-500",
                      product.type === "matrix"
                        ? "h-[60px] w-[220px] lg:h-[82px] lg:w-[302px]"
                        : "size-[240px] lg:size-[310px]",
                      isFocused && "lg:size-[607px]",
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
                    "text-lg sm:text-xl lg:text-[24px] lg:tracking-[-0.48px]",
                    isFocused && "lg:text-[32px] lg:tracking-[-0.64px]",
                  )}
                >
                  {product.name}
                </p>
              </div>
            );
          })}
        </div>

        {/* Slider Navigation for Desktop */}
        <div className="hidden lg:flex gap-[10px] items-center relative shrink-0 drop-shadow-[0px_2px_2px_rgba(26,25,29,0.1)]">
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

        {/* Slider Navigation for Mobile */}
        <div className="flex lg:hidden gap-4 items-center justify-center mt-2">
          <SliderNavButton
            direction="left"
            variant="mobile"
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
          />
          <SliderNavButton
            direction="right"
            variant="mobile"
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
          />
        </div>
      </div>
    </section>
  );
}
