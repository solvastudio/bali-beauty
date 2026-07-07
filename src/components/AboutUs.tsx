import { useEffect, useState } from "react";

const CONTENT = {
  subtitle: "About Us",
  headline: {
    normal1: "Menghadirkan pengalaman ",
    accent: "perawatan rambut dan kecantikan yang personal, profesional, dan penuh perhatian",
    normal2: " sejak 2023 bersama tim hair stylist berpengalaman",
  },
  paragraphs: {
    intro: "Kami menghadirkan perawatan dengan sentuhan personal, detail, dan standar profesional untuk membantu menciptakan kepercayaan diri di setiap kunjungan.",
    history1: "Sejak 2023, kami menghadirkan standar perawatan rambut dan kecantikan dengan dukungan lebih dari 20 hair stylist profesional.",
    history2: "Setiap layanan dirancang dengan detail dan ketelitian untuk memberikan hasil yang elegan dan pengalaman yang berkelas.",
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
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <section
      id="about-us"
      className="relative bg-brand-bg -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] py-16 lg:py-[120px] overflow-hidden z-10 select-none"
    >
      {/* Background Wave Vector - Desktop Only for decoration */}
      <div className="absolute left-0 top-[216px] w-[1786px] h-[901px] pointer-events-none z-0 opacity-40 hidden lg:block">
        <img
          src="/about-bg-wave.svg"
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="mx-auto flex w-full max-w-[1628px] flex-col gap-12 lg:gap-[100px] z-10 relative">
        
        {/* Header Block (Grid or Flex split) */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-4 lg:gap-16 w-full text-left">
          {/* Subtitle */}
          <p className="leading-normal text-[#b584ae] text-sm lg:text-[20px] font-sans font-medium uppercase tracking-wider m-0 lg:w-[150px] shrink-0">
            {CONTENT.subtitle}
          </p>
          {/* Headline */}
          <h2 className="text-[#090909] text-2xl sm:text-3xl lg:text-[48px] lg:leading-normal tracking-tight font-sans font-medium uppercase m-0 max-w-[1100px]">
            <span>{CONTENT.headline.normal1}</span>
            <span className="font-accent not-italic text-[#524950]">
              {CONTENT.headline.accent}
            </span>
            <span>{CONTENT.headline.normal2}</span>
          </h2>
        </div>

        {/* Content Block: Images on Left/Top, Copy on Right/Bottom */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center lg:items-end w-full text-left">
          
          {/* Left: Images Panel */}
          <div className="flex gap-4 lg:gap-[30px] items-start shrink-0 w-full lg:w-auto justify-center lg:justify-start">
            {/* Small Image */}
            <div className="w-[120px] h-[110px] sm:w-[180px] sm:h-[160px] lg:w-[214px] lg:h-[199px] rounded-[20px] overflow-hidden shadow-md shrink-0">
              <img
                src={CONTENT.images.small.src}
                alt={CONTENT.images.small.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                loading="lazy"
              />
            </div>
            {/* Large Image */}
            <div className="w-[200px] h-[280px] sm:w-[320px] sm:h-[450px] lg:w-[381px] lg:h-[530px] rounded-[20px] overflow-hidden shadow-md shrink-0">
              <img
                src={CONTENT.images.large.src}
                alt={CONTENT.images.large.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Paragraphs Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-[30px] text-[#1a191d] text-base sm:text-lg lg:text-[24px] tracking-tight leading-relaxed lg:leading-normal w-full mt-4 lg:mt-0 lg:pb-12">
            <p className="m-0">
              {CONTENT.paragraphs.intro}
            </p>
            <div className="flex flex-col gap-3 lg:gap-4 m-0">
              <p className="m-0">
                {CONTENT.paragraphs.history1}
              </p>
              <p className="m-0">
                {CONTENT.paragraphs.history2}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
