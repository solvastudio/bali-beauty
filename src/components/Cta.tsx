import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import WhatsAppButton from "./WhatsAppButton";

export default function Cta() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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

  return (
    <section
      id="cta"
      ref={sectionRef}
      className={cn(
        "relative bg-brand-bg -mx-6 md:-mx-12 lg:mx-[-50px] overflow-hidden select-none text-left py-16 lg:py-[237px] px-6 md:px-12 flex justify-center items-center transition-all duration-1200 cubic-bezier(0.16, 1, 0.3, 1)",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
      )}
    >
      {/* Background image & Overlay (Full Width Bleed) */}
      <div className="absolute inset-0 z-0">
        <img
          src="/cta/cta-bg.png"
          alt="Salon Background"
          className="w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute inset-0 bg-[#524950]/53" />
      </div>

      {/* Card */}
      <div className="relative z-10 bg-[#f6ebdd] rounded-[20px] w-full max-w-[550px] lg:max-w-[727px] flex flex-col items-center justify-center shadow-[0px_4px_30px_rgba(0,0,0,0.05)] p-8 lg:py-16 lg:px-[30px]">
        <div className="flex flex-col gap-6 lg:gap-[50px] items-center w-full">
          {/* Header Texts */}
          <div className="flex flex-col w-full">
            <h2 className="capitalize font-sans font-medium text-3xl sm:text-4xl lg:text-[64px] text-brand-dark m-0 tracking-tight leading-tight lg:leading-[81px]">
              Book your hair
            </h2>
            <div className="flex gap-2 lg:gap-[10px] items-center w-full justify-center">
              <div className="relative w-[40px] sm:w-[60px] lg:w-[205px] h-[2px] bg-[#524950]/30">
                <img
                  src="/cta/cta-line.svg"
                  alt=""
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none hidden lg:block"
                />
              </div>
              <p className="capitalize font-sans font-medium text-3xl sm:text-4xl lg:text-[64px] tracking-tight lg:tracking-[-1.28px] text-brand-dark m-0">
                moment{" "}
                <span className="font-accent italic text-[#524950]">today</span>
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="font-sans font-normal text-base sm:text-lg lg:text-[28px] text-brand-dark/95 tracking-normal lg:tracking-[-0.56px] leading-relaxed lg:leading-[36px] max-w-sm lg:max-w-[667px] m-0">
            Booking hanya butuh 1 menit. Tim kami siap bantu rekomendasikan
            treatment terbaik untuk kamu.
          </p>

          {/* Reusable WhatsApp Button */}
          <WhatsAppButton
            theme="dark"
            wrapperClassName="w-full flex justify-center"
            className="w-full max-w-[260px] lg:w-[249px] lg:max-w-none py-3 lg:h-[60px] text-sm sm:text-base lg:text-[16px] lg:pl-[28px] lg:pr-[24px]"
            arrowClassName="w-5 h-5 lg:w-[22px] lg:h-[22px]"
          />
        </div>
      </div>
    </section>
  );
}
