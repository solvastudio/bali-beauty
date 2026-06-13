import { useEffect, useRef, useState } from "react";
import ServiceCard from "./ServiceCard";
import { cn } from "@/lib/utils";

const categories = [
  "Hair Care",
  "Nails",
  "Eyelash",
  "Facial",
  "Massage",
  "Brazilian Waxing"
];

const servicesData = [
  {
    title: "Hair Cut",
    description: "Potongan presisi sesuai bentuk wajah & gaya",
    imageSrc: "/services/hair-cut.png",
    imageClassName: "aspect-[4/3] md:aspect-[3/2] xl:h-[632px] xl:aspect-auto",
    className: "col-span-1 md:col-span-2 xl:col-span-2",
  },
  {
    title: "Hair Wash & Styling",
    description: "Cuci dan styling untuk tampilan rapi & fresh",
    imageSrc: "/services/hair-wash.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Creambath",
    description: "Perawatan relaksasi untuk nutrisi & kesehatan rambut",
    imageSrc: "/services/creambath.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Smoothing",
    description: "Meluruskan rambut dengan hasil natural & mudah diatur",
    imageSrc: "/services/smoothing.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Keratin Treatment",
    description: "Mengurangi frizz dan membuat rambut lebih halus & berkilau",
    imageSrc: "/services/keratin.png",
    imageClassName: "aspect-[4/3] md:aspect-[4/3] xl:h-[388px] xl:aspect-auto",
    className: "col-span-1 md:col-span-1 xl:col-span-1",
  },
  {
    title: "Hair Coloring",
    description: "Pewarnaan rambut dengan hasil merata & tahan lama",
    imageSrc: "/services/hair-coloring.png",
    imageClassName: "aspect-[4/3] md:aspect-[3/2] xl:h-[632px] xl:aspect-auto",
    className: "col-span-1 md:col-span-2 xl:col-span-2",
  },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("Hair Care");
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
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const renderContent = () => {
    if (activeCategory !== "Hair Care") {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center w-full min-h-[400px]">
          <div className="rounded-full bg-[#b584ae]/10 p-6 mb-4 animate-bounce">
            <img src="/clock.png" alt="Coming Soon" className="w-12 h-12 opacity-80" />
          </div>
          <h4 className="font-sans font-bold text-2xl text-brand-dark mb-2">Layanan Segera Hadir</h4>
          <p className="font-sans text-brand-dark/70 max-w-md">
            Kami sedang menyiapkan layanan {activeCategory} terbaik untuk Anda. Nantikan kehadirannya segera di cabang terdekat kami!
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-[30px] w-full max-w-[1628px]">
        {servicesData.map((service, index) => (
          <div
            key={service.title}
            className={cn(
              "transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)",
              service.className,
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            )}
            style={{ transitionDelay: `${(index + 1) * 100}ms` }}
          >
            <ServiceCard {...service} />
          </div>
        ))}
      </div>
    );
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-brand-bg py-16 md:py-24 lg:py-[120px] -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] flex flex-col items-center z-10"
    >
      {/* Title Header */}
      <div
        className={cn(
          "flex flex-col items-center text-center gap-3 lg:gap-[10px] mb-10 lg:mb-[60px] w-full max-w-[824px] transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1)",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <p className="font-sans font-medium text-sm lg:text-[20px] text-[#b584ae] tracking-wider uppercase m-0">
          Our Services
        </p>
        <div className="text-3xl sm:text-4xl lg:text-[40px] text-brand-dark tracking-tight leading-tight capitalize">
          <span className="font-sans font-medium block sm:inline">Perawatan Profesional untuk </span>
          <span className="font-accent italic font-medium text-[#524950] block sm:inline">Rambut dan Kecantikan</span>
        </div>
      </div>

      {/* Category Tabs */}
      <div
        className={cn(
          "w-full overflow-x-auto scrollbar-none mb-10 lg:mb-[60px] mx-[-24px] px-6 md:mx-0 md:px-0 transition-all duration-1000 delay-200 cubic-bezier(0.16, 1, 0.3, 1)",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <div className="flex gap-[15px] md:flex-wrap md:justify-center min-w-max md:min-w-0">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-6 py-2.5 md:px-[36px] md:py-[12px] border border-[#b584ae] font-sans text-sm md:text-lg lg:text-[24px] tracking-tight whitespace-nowrap transition-all duration-300 select-none cursor-pointer",
                  isActive
                    ? "bg-[#b584ae] text-brand-bg font-semibold border-[#b584ae] shadow-md shadow-brand-accent/20"
                    : "bg-transparent text-brand-dark font-medium border-[#b584ae]/40 hover:border-[#b584ae] hover:bg-[#b584ae]/5"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Content */}
      <div className="w-full flex justify-center">
        {renderContent()}
      </div>

      {/* Footer Button */}
      <div
        className={cn(
          "mt-12 lg:mt-[80px] transition-all duration-1000 delay-500 cubic-bezier(0.16, 1, 0.3, 1)",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <button
          className="group/btn border-2 border-brand-dark rounded-full pl-[28px] pr-[24px] py-[14px] text-sm md:text-[16px] font-sans font-medium uppercase tracking-wider text-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300 shadow-[0px_2px_6px_0px_rgba(181,132,174,0.08),0px_6px_16px_0px_rgba(181,132,174,0.12)] cursor-pointer flex items-center gap-[8px]"
        >
          Show All Services
          <img
            src="/services/arrow.svg"
            alt="Arrow Icon"
            className="h-[22px] w-[22px] shrink-0 rotate-45 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 brightness-0 group-hover/btn:brightness-100 group-hover/btn:invert"
          />
        </button>
      </div>
    </section>
  );
}
