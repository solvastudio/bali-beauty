import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import WhatsAppButton from "./WhatsAppButton";

export default function Cta() {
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

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] overflow-hidden z-10"
      style={{
        height: isMounted && isDesktop ? `${1117 * scale}px` : "auto",
      }}
    >
      {/* Background Image & Overlay (Full Viewport covering 100% width) */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Salon Background"
          className="h-full w-full object-cover object-center"
          src="/cta/bg.png"
        />
        <div className="absolute inset-0 bg-brand-overlay" />
      </div>

      {/* ========================================================================= */}
      {/* DESKTOP VIEWPORT (>= lg) - Strictly 1:1 with Figma Coordinates, scaled */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "hidden lg:flex justify-center w-[calc(100%+100px)] lg:mx-[-50px] overflow-hidden relative transition-all duration-1000 z-10",
          isVisible && isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        )}
        style={{
          height: `${1117 * scale}px`,
          display: isMounted && isDesktop ? "flex" : "none",
        }}
      >
        <div
          className="w-[1728px] h-[1117px] relative shrink-0 select-none"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
          data-node-id="12:935"
        >
          {/* Content Card Layers (Node 12:938 & 12:939) */}
          <div
            className="absolute bg-brand-bg h-[633px] left-[137px] rounded-[20px] top-[193px] w-[727px] shadow-[0px_4px_30px_rgba(0,0,0,0.03)]"
            data-node-id="12:938"
          />
          {/* Layer Tint (Node 12:939) */}
          <div
            className="absolute bg-[rgba(246,235,221,0.5)] h-[633px] left-[137px] rounded-[20px] top-[193px] w-[727px]"
            data-node-id="12:939"
          />

          {/* Content Block (Node 12:940) */}
          <div
            className="absolute flex flex-col gap-[50px] items-center left-[176px] top-[319px] w-[649px] z-10"
            data-node-id="12:940"
          >
            {/* Title / Heading (Node 12:941) */}
            <div
              className="flex flex-col items-start relative shrink-0 w-[640px]"
              data-node-id="12:941"
            >
              <h2 className="capitalize font-sans font-medium leading-normal relative shrink-0 text-brand-dark text-[64px] tracking-[-1.28px] w-full m-0">
                Book your hair
              </h2>
              <div
                className="flex gap-[10px] items-center relative shrink-0 w-full"
                data-node-id="12:943"
              >
                {/* Line Decor (Node 12:944) */}
                <div className="h-[2px] relative shrink-0 w-[205px]" data-node-id="12:944">
                  <img
                    alt=""
                    className="block max-w-none w-full h-full"
                    src="/cta/line.svg"
                  />
                </div>
                {/* Accent Texts (Node 12:945) */}
                <p className="capitalize font-sans font-medium leading-normal relative shrink-0 text-brand-dark text-[64px] tracking-[-1.28px] m-0">
                  moment{" "}
                  <span className="font-accent italic text-[#524950]">today</span>
                </p>
              </div>
            </div>

            {/* Description Paragraph (Node 12:946) */}
            <p
              className="capitalize font-sans font-medium leading-normal text-brand-dark text-[28px] text-center tracking-[-0.56px] m-0 w-full"
              data-node-id="12:946"
            >
              Booking hanya butuh 1 menit. Tim kami siap bantu rekomendasikan treatment terbaik untuk kamu.
            </p>

            {/* WhatsApp CTA Button (Node 12:947) */}
            <WhatsAppButton
              phone="628123456789"
              message="Booking hanya butuh 1 menit. Tim kami siap bantu rekomendasikan treatment terbaik untuk kamu."
              className="w-[249px] h-[60px] border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-brand-bg font-sans font-semibold text-[16px] uppercase tracking-wider shadow-[0px_2px_6px_rgba(181,132,174,0.08),0px_6px_16px_rgba(181,132,174,0.12)] gap-2 rounded-full cursor-pointer flex items-center justify-center"
              arrowClassName="brightness-0 group-hover/button:brightness-100 group-hover/button:invert"
              wrapperClassName="shrink-0"
              data-node-id="12:947"
            />
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET VIEWPORTS (< lg) - Responsive Fluid Layout */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center py-16 md:py-24 lg:hidden transition-all duration-1000",
          isVisible && isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
        style={{
          display: isMounted && isDesktop ? "none" : "flex",
        }}
      >
        {/* Content Card for Mobile/Tablet */}
        <div className="relative z-10 w-11/12 max-w-2xl bg-brand-bg/95 backdrop-blur-[2px] rounded-2xl p-6 sm:p-10 md:p-14 shadow-2xl border border-white/10 my-4 flex flex-col items-center gap-8 text-center">
          {/* Title */}
          <div className="flex flex-col items-center gap-2 w-full">
            <h2 className="capitalize font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-brand-dark leading-tight m-0">
              Book your hair
            </h2>
            <div className="flex items-center justify-center gap-3 w-full">
              {/* Responsive Decorative Line */}
              <div className="h-[2px] bg-brand-dark flex-1 max-w-[80px] hidden sm:block opacity-60" />
              <p className="capitalize font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-brand-dark m-0 whitespace-nowrap">
                moment{" "}
                <span className="font-accent italic text-[#524950] font-normal">today</span>
              </p>
              <div className="h-[2px] bg-brand-dark flex-1 max-w-[80px] hidden sm:block opacity-60" />
            </div>
          </div>

          {/* Description */}
          <p className="font-sans font-medium text-base sm:text-lg md:text-xl text-brand-dark leading-relaxed m-0 max-w-md">
            Booking hanya butuh 1 menit. Tim kami siap bantu rekomendasikan treatment terbaik untuk kamu.
          </p>

          {/* WhatsApp Button */}
          <WhatsAppButton
            phone="628123456789"
            message="Booking hanya butuh 1 menit. Tim kami siap bantu rekomendasikan treatment terbaik untuk kamu."
            className="h-12 sm:h-14 px-6 sm:px-8 border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-brand-bg font-sans font-bold text-sm sm:text-base uppercase tracking-wider shadow-lg rounded-full cursor-pointer flex items-center justify-center gap-2.5"
            arrowClassName="brightness-0 group-hover/button:brightness-100 group-hover/button:invert"
            wrapperClassName="w-fit"
          />
        </div>
      </div>
    </section>
  );
}
