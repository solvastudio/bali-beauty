import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// 1. Content configuration for single source of truth
const CONTENT = {
  subtitle: "About Us",
  headline: {
    normal1: "Menghadirkan pengalaman ",
    accent: "perawatan rambut dan kecantikan yang personal, profesional, dan penuh perhatian",
    normal2: " sejak 2023 bersama tim hair stylist berpengalaman",
  },
  paragraphs: {
    intro: "Kami menghadirkan perawatan dengan sentuhan personal, detail, dan standar profesional untuk membantu menciptakan kepercayaan diri di setiap kunjungan.",
    historyPrefix: "Sejak 2023, kami menghadirkan standar perawatan rambut dan kecantikan ",
    historySuffix: "dengan dukungan lebih dari 20 hair stylist profesional. Setiap layanan dirancang dengan detail dan ketelitian untuk memberikan hasil yang elegan dan pengalaman yang berkelas.",
    // Mobile specific paragraphs for cleaner semantic split
    historyMobile1: "Sejak 2023, kami menghadirkan standar perawatan rambut dan kecantikan dengan dukungan lebih dari 20 hair stylist profesional.",
    historyMobile2: "Setiap layanan dirancang dengan detail dan ketelitian untuk memberikan hasil yang elegan dan pengalaman yang berkelas.",
  },
  images: {
    small: {
      src: "/about-small.png",
      alt: "Bali Beauty Salon Interior",
    },
    large: {
      src: "/about-large.png",
      alt: "Hair styling treatment",
    },
  },
};

export default function AboutUs() {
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
      setScale(isLg ? Math.min(1, window.innerWidth / 1728) : 1);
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

  return (
    <section
      id="about-us"
      ref={sectionRef}
      className="relative bg-brand-bg -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] overflow-hidden z-10"
      style={{
        height: isMounted && isDesktop ? `${1117 * scale}px` : "auto",
      }}
    >
      {/* ========================================================================= */}
      {/* DESKTOP VIEWPORT (>= lg) - Strictly 1:1 with Figma Coordinates, scaled */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "hidden lg:flex justify-center w-[calc(100%+100px)] lg:mx-[-50px] overflow-hidden relative transition-opacity duration-[1000ms]",
          isVisible && isMounted ? "opacity-100" : "opacity-0"
        )}
        style={{
          height: `${1117 * scale}px`,
        }}
      >
        <div
          className="w-[1728px] h-[1117px] relative shrink-0 select-none"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
        >
          {/* Background Wave Vector */}
          <div
            className={cn(
              "absolute left-0 top-[216px] w-[1786px] h-[901px] pointer-events-none z-0 transition-opacity duration-1500 ease-out",
              isVisible ? "opacity-40" : "opacity-0"
            )}
          >
            <img
              src="/about-bg-wave.svg"
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Header Block */}
          <div className="[word-break:break-word] absolute flex font-sans font-medium items-start justify-between left-[50px] top-[83px] uppercase w-[1634px] z-10">
            {/* Subtitle */}
            <p
              className={cn(
                "leading-[normal] relative shrink-0 text-[#b584ae] text-[20px] tracking-[-0.4px] w-[107px] m-0 transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1)",
                isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              )}
            >
              {CONTENT.subtitle}
            </p>
            {/* Headline */}
            <h2
              className={cn(
                "relative shrink-0 text-[#090909] text-[48px] tracking-[-0.96px] w-[1009px] m-0 leading-normal font-sans font-medium uppercase text-left transition-all duration-[1200ms] delay-[150ms] cubic-bezier(0.16, 1, 0.3, 1)",
                isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              )}
            >
              <span>{CONTENT.headline.normal1}</span>
              <span className="font-accent not-italic text-[#524950]">
                {CONTENT.headline.accent}
              </span>
              <span>{CONTENT.headline.normal2}</span>
            </h2>
          </div>

          {/* Content Block */}
          <div className="absolute flex gap-[30px] items-end left-[50px] top-[559px] z-10 text-left">
            {/* Images Block (Kiri) */}
            <div className="flex gap-[30px] items-start shrink-0 relative rounded-[20px]">
              {/* Small Image */}
              <div
                className={cn(
                  "h-[199px] w-[214px] rounded-[20px] overflow-hidden shadow-md shrink-0 transition-all duration-[1200ms] delay-[300ms] cubic-bezier(0.16, 1, 0.3, 1)",
                  isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-12 opacity-0 scale-95"
                )}
              >
                <img
                  src={CONTENT.images.small.src}
                  alt={CONTENT.images.small.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.05]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              {/* Large Image */}
              <div
                className={cn(
                  "h-[530px] w-[381px] rounded-[20px] overflow-hidden shadow-md shrink-0 transition-all duration-[1200ms] delay-[450ms] cubic-bezier(0.16, 1, 0.3, 1)",
                  isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-16 opacity-0 scale-95"
                )}
              >
                <img
                  src={CONTENT.images.large.src}
                  alt={CONTENT.images.large.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.05]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Paragraphs Block (Kanan) */}
            <div
              className={cn(
                "[word-break:break-word] capitalize flex font-sans font-medium gap-[14px] items-end shrink-0 text-[#1a191d] text-[24px] tracking-[-0.48px] transition-all duration-[1200ms] delay-[600ms] cubic-bezier(0.16, 1, 0.3, 1)",
                isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              )}
            >
              <p className="leading-normal relative shrink-0 w-[496px] m-0">
                {CONTENT.paragraphs.intro}
              </p>
              <div className="leading-[0] relative shrink-0 w-[496px] whitespace-pre-wrap">
                <p className="leading-normal mb-0">
                  {CONTENT.paragraphs.historyPrefix}
                </p>
                <p className="leading-normal m-0">
                  {CONTENT.paragraphs.historySuffix}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET VIEWPORTS (< lg) - Responsive Fluid Layout */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-12 py-16 md:py-24 lg:hidden select-none transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1)",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}
      >
        {/* Top Header Block */}
        <div className="flex flex-col gap-3 w-full text-left">
          <p className="font-sans font-medium text-sm md:text-base text-[#b584ae] tracking-wider uppercase m-0">
            {CONTENT.subtitle}
          </p>
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl text-[#090909] tracking-tight leading-tight m-0 uppercase">
            {CONTENT.headline.normal1}
            <span className="font-accent not-italic text-[#524950]">
              {CONTENT.headline.accent}
            </span>{" "}
            {CONTENT.headline.normal2}
          </h2>
        </div>

        {/* Bottom Content Block */}
        <div className="flex flex-col gap-8 items-center w-full">
          {/* Images Block */}
          <div className="flex gap-4 items-start w-full justify-center">
            <div className="w-[120px] h-[110px] sm:w-[180px] sm:h-[160px] rounded-[20px] overflow-hidden shadow-md shrink-0">
              <img
                src={CONTENT.images.small.src}
                alt={CONTENT.images.small.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.05]"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="w-[200px] h-[280px] sm:w-[320px] sm:h-[450px] rounded-[20px] overflow-hidden shadow-md shrink-0">
              <img
                src={CONTENT.images.large.src}
                alt={CONTENT.images.large.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.05]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Description Paragraphs Block (Grid layout: stacked on mobile, 2-column grid on tablet) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left text-[#1a191d] capitalize [word-break:break-word] w-full mt-4">
            <p className="font-sans font-medium text-base sm:text-lg leading-relaxed m-0 w-full">
              {CONTENT.paragraphs.intro}
            </p>
            <div className="font-sans font-medium text-base sm:text-lg leading-relaxed m-0 w-full flex flex-col gap-3">
              <p className="m-0">
                {CONTENT.paragraphs.historyMobile1}
              </p>
              <p className="m-0">
                {CONTENT.paragraphs.historyMobile2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
