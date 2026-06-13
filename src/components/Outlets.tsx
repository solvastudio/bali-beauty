import { useEffect, useRef, useState } from "react";
import OutletCard from "./OutletCard";

const outletData = [
  {
    name: "Cabang Mambal",
    imageSrc: "/outlet-placeholder.png",
    address: "Jalan Raya Mambal, Abiansemal, Badung",
    hours: "08.00 – 20.00",
    waPhone: "6281234567890",
    waMessage:
      "Halo Bali Beauty Cabang Mambal, saya ingin memesan layanan hair treatment.",
    mapLink:
      "https://maps.google.com/?q=Bali+Beauty+Cabang+Mambal+Abiansemal+Badung",
    className: "lg:mt-0",
  },
  {
    name: "Cabang Yehmbang",
    imageSrc: "/outlet-placeholder.png",
    address: "Jalan Raya Denpasar-Gilimanuk, Yehmbang",
    hours: "08.00 – 20.00",
    waPhone: "6281234567890",
    waMessage:
      "Halo Bali Beauty Cabang Yehmbang, saya ingin memesan layanan hair treatment.",
    mapLink:
      "https://maps.google.com/?q=Bali+Beauty+Cabang+Yehmbang+Denpasar-Gilimanuk",
    className: "xl:mt-[184px]",
  },
  {
    name: "Cabang Ijogading",
    imageSrc: "/outlet-placeholder.png",
    address: "Pasar Ijogading, Negara",
    hours: "08.00 – 20.00",
    waPhone: "6281234567890",
    waMessage:
      "Halo Bali Beauty Cabang Ijogading, saya ingin memesan layanan hair treatment.",
    mapLink:
      "https://maps.google.com/?q=Bali+Beauty+Cabang+Ijogading+Pasar+Ijogading+Negara",
    className: "lg:mt-0",
  },
];

export default function Outlets() {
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

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="outlets"
      ref={sectionRef}
      className={`relative bg-brand-bg py-16 md:py-24 lg:py-[120px] -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] flex flex-col items-center z-10`}
    >
      {/* Title Header */}
      <div
        className={`flex flex-col items-center text-center gap-3 lg:gap-[10px] mb-12 lg:mb-[93px] w-full max-w-[652px] transition-all duration-1200 cubic-bezier(0.16, 1, 0.3, 1) ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="font-sans font-medium text-sm lg:text-[20px] text-[#b584ae] tracking-wider uppercase m-0">
          Visit Our Outlets
        </p>
        <div className="text-3xl sm:text-4xl lg:text-[40px] text-[#090909] tracking-tight leading-tight capitalize">
          <p className="font-sans font-medium m-0">
            Mulai Perjalanan Rambut Terbaikmu
          </p>
          <p className="font-accent italic font-medium text-[#524950] m-0">
            di Cabang Terdekat Kami
          </p>
        </div>
      </div>

      {/* Grid Cabang - Mobile First: 1 Kolom -> Tablet: 2 Kolom -> Desktop: 3 Kolom */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12 lg:gap-[50px] w-full max-w-[1628px]">
        {outletData.map((outlet, index) => (
          <div
            key={outlet.name}
            className={`w-full transition-all duration-1200 cubic-bezier(0.16, 1, 0.3, 1) ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
            }`}
            style={{ transitionDelay: `${(index + 1) * 150}ms` }}
          >
            <OutletCard {...outlet} />
          </div>
        ))}
      </div>
    </section>
  );
}
