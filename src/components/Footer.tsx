import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export default function Footer() {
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


  const socials = [
    { name: "Instagram", url: "https://instagram.com", icon: "/footer/icon-ig.png" },
    { name: "TikTok", url: "https://tiktok.com", icon: "/footer/icon-tiktok.png" },
    { name: "Facebook", url: "https://facebook.com", icon: "/footer/icon-fb.png" },
    { name: "X", url: "https://x.com", icon: "/footer/icon-x.png" },
  ];

  return (
    <footer
      id="footer"
      ref={sectionRef}
      className="relative bg-[#f0e5e1] -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] overflow-hidden z-10 text-black font-sans select-none"
      style={{
        height: isMounted && isDesktop ? `${750 * scale}px` : "auto",
      }}
    >
      {/* ========================================================================= */}
      {/* DESKTOP VIEWPORT (>= lg) - Strictly 1:1 with Figma Coordinates, scaled */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "hidden lg:flex justify-center w-[calc(100%+100px)] lg:mx-[-50px] overflow-hidden relative transition-opacity duration-1000",
          isVisible && isMounted ? "opacity-100" : "opacity-0"
        )}
        style={{
          height: `${750 * scale}px`,
          display: isMounted && isDesktop ? "flex" : "none",
        }}
      >
        <div
          className="w-[1728px] h-[750px] relative shrink-0"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
          data-node-id="12:1020"
        >
          {/* Logo Bali Beauty */}
          <div className="absolute left-[-57px] size-[409px] top-[2px]" data-node-id="12:1023">
            <img
              alt="Bali Beauty Salon Logo"
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src="/footer/logo-footer.png"
            />
          </div>

          {/* Navigation Columns */}
          <div className="absolute content-stretch flex gap-[100px] items-start left-[calc(41.67%+19px)] top-[111px] w-[936px]" data-node-id="12:1024">
            {/* GENERAL Column */}
            <div className="content-stretch flex flex-col gap-[50px] items-start relative shrink-0 text-[20px] text-black uppercase w-[172px]" data-node-id="12:1025">
              <p className="font-semibold text-black tracking-wider" data-node-id="12:1026">
                GENERAL
              </p>
              <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-full" data-node-id="12:1027">
                {[
                  { label: "about", href: "#about-us" },
                  { label: "outlets", href: "#outlets" },
                  { label: "services", href: "#services" },
                  { label: "products", href: "#products" },
                  { label: "testimonial", href: "#testimonials" },
                  { label: "gALLERY", href: "#gallery" },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="relative shrink-0 w-full !text-black hover:text-black font-medium hover:translate-x-1 transition-all duration-200"
                    data-node-id={`12:${1028 + idx}`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            {/* SUPPORT Column */}
            <div className="content-stretch flex flex-col gap-[50px] items-start relative shrink-0 text-[20px] text-black uppercase w-[123px]" data-node-id="12:1034">
              <p className="font-semibold text-black tracking-wider" data-node-id="12:1035">
                SUPPORT
              </p>
              <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-full" data-node-id="12:1036">
                <a
                  href="#faq"
                  className="relative shrink-0 w-full text-black! hover:text-black font-medium hover:translate-x-1 transition-all duration-200"
                  data-node-id="12:1037"
                >
                  FAQ
                </a>
                <a
                  href="#contact"
                  className="relative shrink-0 w-full text-black! hover:text-black font-medium hover:translate-x-1 transition-all duration-200"
                  data-node-id="12:1038"
                >
                  contact
                </a>
              </div>
            </div>

            {/* TERMS Column */}
            <div className="content-stretch flex flex-col gap-[50px] items-start relative shrink-0 w-[123px]" data-node-id="12:1039">
              <p className="font-semibold text-black! tracking-wider uppercase w-full" data-node-id="12:1040">
                TERMS
              </p>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="12:1041">
                <a
                  href="#terms"
                  className="relative shrink-0 w-full text-black! hover:text-black font-medium hover:translate-x-1 transition-all duration-200"
                  data-node-id="12:1042"
                >
                  TERMS
                </a>
              </div>
            </div>

            {/* ADDRESS Column */}
            <div className="content-stretch flex flex-col gap-[37px] h-[233px] items-start relative shrink-0 w-[268px]" data-node-id="12:1043">
              <p className="font-semibold text-black tracking-wider uppercase w-full" data-node-id="12:1044">
                address
              </p>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="12:1045">
                <p className="font-medium text-black uppercase w-full" data-node-id="12:1046">
                  Mambal, badung
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[25px] h-[95px] items-start relative shrink-0 text-black uppercase w-full" data-node-id="12:1047">
                <p className="relative shrink-0 w-full font-medium text-black" data-node-id="12:1048">
                  yehembang, negara
                </p>
                <p className="relative shrink-0 w-full font-medium text-black" data-node-id="12:1049">
                  Ijogading, negara
                </p>
              </div>
            </div>
          </div>

          {/* Follow Us Header */}
          <p className="absolute capitalize font-medium text-[20px] text-black top-[432px] left-[calc(4.17%-19px)] w-[95px]" data-node-id="12:1059">
            Follow Us
          </p>

          {/* Social Media Icons */}
          <div className="absolute content-stretch flex gap-[20px] items-center left-[calc(4.17%-19px)] top-[478px]" data-node-id="12:1050">
            {socials.map((social, idx) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="bg-[#1a191d] hover:bg-[#323038] content-stretch flex items-start p-[15px] relative rounded-[30px] shrink-0 size-[60px] transition-all duration-300 hover:scale-110 shadow-md"
                data-node-id={`12:${1051 + idx * 2}`}
              >
                <div className="relative shrink-0 size-[30px]" data-node-id={`12:${1052 + idx * 2}`}>
                  <img
                    alt={social.name}
                    className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                    src={social.icon}
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Large Background Watermark "BALI BEAUTY" */}
          <p className="absolute font-semibold h-[140px] leading-none left-[calc(54.17%-8px)] text-[128px] text-black top-[603px] uppercase w-[812px] select-none pointer-events-none" data-node-id="12:1021">
            bali beauty
          </p>

          {/* Copyright */}
          <p className="absolute font-normal h-[30px] leading-[1.25] left-[calc(4.17%-19px)] text-[20px] text-black top-[706px] uppercase w-[371px] whitespace-pre-wrap" data-node-id="12:1022">
            solva studio ALL RIGHTS RESERVED
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE/TABLET VIEWPORTS (< lg) - Responsive Flow Layout */}
      {/* ========================================================================= */}
      <div
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-12 py-16 md:py-24 lg:hidden transition-all duration-1000 ease-out",
          isVisible && isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <div className="flex flex-col gap-10">
          {/* Logo & Follow Us Group */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 border-b border-black/10 pb-8">
            <div className="w-full shrink-0 flex justify-center">
              <img
                src="/footer/logo-footer.png"
                alt="Bali Beauty Salon Logo"
                className="w-64 h-64 object-contain"
              />
            </div>
            
            {/* Follow Us */}
            <div className="flex flex-col gap-3">
              <p className="font-semibold text-black tracking-wider text-sm uppercase">Follow Us</p>
              <div className="flex gap-4">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center bg-[#1a191d] rounded-full size-[50px] hover:scale-110 active:scale-95 transition-all duration-200 shadow-sm"
                  >
                    <img
                      src={social.icon}
                      alt={social.name}
                      className="size-[24px] object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigasi Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* General */}
            <div className="flex flex-col gap-4">
              <p className="font-semibold text-black tracking-wider text-sm uppercase">GENERAL</p>
              <ul className="flex flex-col gap-3">
                {[
                  { label: "about", href: "#about-us" },
                  { label: "outlets", href: "#outlets" },
                  { label: "services", href: "#services" },
                  { label: "products", href: "#products" },
                  { label: "testimonial", href: "#testimonials" },
                  { label: "gallery", href: "#gallery" },
                ].map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="!text-black hover:text-black font-medium text-sm transition-colors uppercase"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="flex flex-col gap-4">
              <p className="font-semibold !text-black tracking-wider text-sm uppercase">SUPPORT</p>
              <ul className="flex flex-col gap-3">
                {[
                  { label: "FAQ", href: "#faq" },
                  { label: "contact", href: "#contact" },
                ].map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="!text-black hover:text-black font-medium text-sm transition-colors uppercase"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Terms */}
            <div className="flex flex-col gap-4">
              <p className="font-semibold !text-black tracking-wider text-sm uppercase">TERMS</p>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#terms"
                    className="!text-black hover:text-black font-medium text-sm transition-colors uppercase"
                  >
                    TERMS
                  </a>
                </li>
              </ul>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-4">
              <p className="font-semibold !text-black tracking-wider text-sm uppercase">ADDRESS</p>
              <ul className="flex flex-col gap-3 text-black font-medium text-sm uppercase">
                <li>Mambal, badung</li>
                <li>yehembang, negara</li>
                <li>Ijogading, negara</li>
              </ul>
            </div>
          </div>

          {/* Bottom Branding / Copyright */}
          <div className="flex flex-col gap-4 items-center justify-between border-t border-black/10 pt-8 mt-4 text-center">
            <h2 className="text-[40px] sm:text-[60px] md:text-[80px] font-bold tracking-tight leading-none text-black/10 uppercase select-none">
              bali beauty
            </h2>
            <p className="text-xs md:text-sm tracking-widest text-black/60 uppercase">
              solva studio ALL RIGHTS RESERVED
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
