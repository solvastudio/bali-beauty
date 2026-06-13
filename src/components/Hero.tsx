import { useState, useEffect } from "react";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  const categories = ["Hair Care", "Nail Care", "Facial", "Waxing"];
  const [scale, setScale] = useState(1);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        const scaleW = window.innerWidth / 1728;
        const scaleH = window.innerHeight / 1117;
        setScale(Math.min(1, scaleW, scaleH));
      } else {
        setScale(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      className={`relative overflow-hidden bg-brand-dark z-10 hero-scaled-section -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px]`}
      style={
        {
          height: "100dvh",
          "--hero-scale": `${scale}`,
        } as React.CSSProperties
      }
    >
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.png"
          alt="Bali Beauty Salon Interior"
          className="h-full w-full object-cover object-center blur-[1px]"
        />
        <div className="absolute inset-0 bg-brand-overlay" />
      </div>

      {/* ========================================================================= */}
      {/* DESKTOP VIEWPORT (>= lg) - Strictly 1:1 with Figma Coordinates, scaled */}
      {/* ========================================================================= */}
      <div
        className={`hidden lg:flex justify-center w-[calc(100%+100px)] lg:mx-[-50px] overflow-hidden relative h-full transition-opacity duration-500 ${isMounted ? "opacity-100" : "opacity-0"}`}
      >
        <div
          className="w-[1728px] h-[1117px] relative shrink-0 select-none"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
        >
          {/* Categories Menu */}
          <div className="absolute top-[604px] left-[53px] w-[1622px] flex justify-between items-center text-[#f0e5e1] font-sans font-medium text-2xl leading-normal z-20 animate-fade-in anim-delay-300">
            {categories.map((cat) => (
              <span
                key={cat}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Divider Line */}
          <div className="absolute left-[53px] top-[651px] w-[1622px] h-[2px] z-20 animate-fade-in anim-delay-400">
            <img
              src="/line.svg"
              alt=""
              className="block w-full h-full object-cover"
            />
          </div>

          {/* Giant Headline: Bali */}
          <p className="absolute left-[43px] top-[634px] w-[427px] h-[233px] font-sans font-medium text-[216px] text-brand-bg leading-none tracking-tight z-20 animate-rise-in anim-delay-100">
            Bali
          </p>

          {/* Giant Headline: Beauty */}
          <p className="absolute left-[314px] top-[821px] w-[789px] h-[271px] font-sans font-medium text-[216px] text-brand-bg leading-none tracking-tight z-20 animate-rise-in anim-delay-200">
            Beauty
          </p>

          {/* Slogan, Description & CTA Block */}
          <div className="absolute left-[1297px] top-[800px] w-[391px] flex flex-col gap-[24px] items-start z-20 text-left animate-rise-in anim-delay-400">
            {/* Slogan */}
            <div className="font-sans font-medium text-[32px] text-brand-bg leading-tight w-[334px]">
              <p className="m-0">Because You Deserve</p>
              <p className="font-accent italic m-0">To Feel Beautiful</p>
            </div>

            {/* Description */}
            <p className="font-sans font-medium text-xl text-brand-bg leading-normal w-full">
              Nikmati perawatan rambut & kecantikan terbaik dengan pengalaman
              salon yang profesional di setiap cabang kami.
            </p>

            {/* CTA Button */}
            <WhatsAppButton className="w-[249px] h-[60px] text-base font-sans font-medium uppercase tracking-wider gap-2 cursor-pointer shadow-[0px_2px_6px_rgba(181,132,174,0.08),0px_6px_16px_rgba(181,132,174,0.12)]" />
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET VIEWPORTS (< lg) - Responsive Fluid Layout */}
      {/* ========================================================================= */}
      <div className="relative z-10 mx-auto flex justify-between! w-full max-w-7xl h-full flex-col pt-[12dvh] pb-[4dvh] md:pt-[15dvh] md:pb-[6dvh] lg:hidden select-none">
        {/* Categories Bar */}
        <div className="w-full border-b border-brand-bg/20 pb-2 md:pb-4 animate-fade-in anim-delay-300">
          <div className="flex justify-between gap-6 overflow-x-auto whitespace-nowrap scrollbar-none py-5 md:py-2 text-[#f0e5e1] font-sans font-medium text-base sm:text-lg md:text-xl md:justify-between">
            {categories.map((cat) => (
              <span
                key={cat}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Stacked giant text "Bali Beauty" */}
        <div className="my-[2.5dvh] md:my-[3.5dvh] flex flex-col animate-rise-in anim-delay-100">
          <h1 className="font-sans text-5xl sm:text-7xl md:text-[100px] font-medium tracking-tight text-brand-bg leading-[0.85]">
            Bali
          </h1>
          <h1 className="font-sans text-5xl sm:text-7xl md:text-[100px] font-medium tracking-tight text-brand-bg leading-[0.85] pl-[40px] sm:pl-[60px] md:pl-[100px]">
            Beauty
          </h1>
        </div>

        {/* Slogan, Description & CTA */}
        <div className="flex flex-col gap-[2dvh] md:gap-[3dvh] max-w-md text-left animate-rise-in anim-delay-200">
          {/* Slogan */}
          <div className="font-sans font-medium text-brand-bg text-xl sm:text-2xl md:text-3xl leading-tight">
            <p className="m-0">Because You Deserve</p>
            <p className="font-accent italic m-0">To Feel Beautiful</p>
          </div>

          {/* Description */}
          <p className="font-sans text-xs sm:text-sm md:text-base leading-relaxed text-brand-bg/90">
            Nikmati perawatan rambut & kecantikan terbaik dengan pengalaman
            salon yang profesional di setiap cabang kami.
          </p>

          {/* CTA Button */}
          <WhatsAppButton className="h-[52px] md:h-[60px] px-6 md:px-8 text-xs md:text-base font-semibold uppercase tracking-wider gap-2 cursor-pointer shadow-lg" />
        </div>
      </div>
    </section>
  );
}
