import { useEffect, useState } from "react";
import { navigationLinks, socialMedia, branchesContact } from "@/data/siteConfig";

export default function Footer() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <footer
      id="footer"
      className="relative bg-[#f0e5e1] -mx-6 md:-mx-12 lg:mx-[-50px] px-6 md:px-12 lg:px-[50px] py-16 lg:py-20 overflow-hidden z-10 text-black font-sans select-none"
    >
      <div className="mx-auto flex w-full max-w-[1628px] flex-col gap-12 lg:gap-16">
        
        {/* Main Content Grid: Left Logo/Socials/Copyright, Right Nav Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Logo & Socials (Grid span 5) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start gap-8 lg:gap-10">
            {/* Logo */}
            <div className="w-[200px] h-[200px] lg:w-[280px] lg:h-[280px] shrink-0">
              <img
                alt="Bali Beauty Salon Logo"
                className="w-full h-full object-contain pointer-events-none"
                src="/footer/logo-footer.png"
              />
            </div>
            
            {/* Follow Us & Socials */}
            <div className="flex flex-col gap-3 items-center lg:items-start">
              <p className="font-semibold text-black tracking-wider text-sm lg:text-[20px] uppercase">
                Follow Us
              </p>
              <div className="flex gap-4">
                {socialMedia.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center bg-[#1a191d] rounded-full size-[50px] lg:size-[60px] hover:scale-110 active:scale-95 transition-all duration-300 shadow-md"
                  >
                    <img
                      src={social.icon}
                      alt={social.name}
                      className="size-[24px] lg:size-[30px] object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Nav Links Columns (Grid span 7) */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-[50px] xl:gap-[80px] pt-4 lg:pt-10 text-left">
            {/* GENERAL */}
            <div className="flex flex-col gap-6 lg:gap-[50px]">
              <p className="font-semibold text-black tracking-wider text-sm lg:text-[20px] uppercase">
                GENERAL
              </p>
              <ul className="flex flex-col gap-3 lg:gap-[15px]">
                {navigationLinks.general.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="!text-black hover:text-black font-medium text-sm lg:text-[20px] transition-all duration-200 hover:translate-x-1 inline-block uppercase"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* SUPPORT */}
            <div className="flex flex-col gap-6 lg:gap-[50px]">
              <p className="font-semibold text-black tracking-wider text-sm lg:text-[20px] uppercase">
                SUPPORT
              </p>
              <ul className="flex flex-col gap-3 lg:gap-[15px]">
                {navigationLinks.support.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="!text-black hover:text-black font-medium text-sm lg:text-[20px] transition-all duration-200 hover:translate-x-1 inline-block uppercase"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* TERMS */}
            <div className="flex flex-col gap-6 lg:gap-[50px]">
              <p className="font-semibold text-black tracking-wider text-sm lg:text-[20px] uppercase">
                TERMS
              </p>
              <ul className="flex flex-col gap-3 lg:gap-[15px]">
                {navigationLinks.terms.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="!text-black hover:text-black font-medium text-sm lg:text-[20px] transition-all duration-200 hover:translate-x-1 inline-block uppercase"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ADDRESS */}
            <div className="flex flex-col gap-6 lg:gap-[50px]">
              <p className="font-semibold text-black tracking-wider text-sm lg:text-[20px] uppercase">
                ADDRESS
              </p>
              <ul className="flex flex-col gap-3 lg:gap-[25px] font-medium text-sm lg:text-[20px] text-black uppercase">
                {branchesContact.map((branch) => (
                  <li key={branch.name}>{branch.name}</li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Branding / Copyright */}
        <div className="flex flex-col lg:flex-row items-center justify-between border-t border-black/10 pt-8 lg:pt-[50px] gap-6 text-center lg:text-left">
          <p className="order-2 lg:order-1 font-normal text-sm lg:text-[20px] text-black uppercase tracking-wider">
            solva studio ALL RIGHTS RESERVED
          </p>
          <h2 className="order-1 lg:order-2 text-[48px] sm:text-[80px] lg:text-[128px] font-bold tracking-tight leading-none text-black uppercase select-none pointer-events-none">
            bali beauty
          </h2>
        </div>

      </div>
    </footer>
  );
}
