import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const logoUrl = "/logo.png";

interface HeaderProps {
  desktopOnly?: boolean;
  mobileOnly?: boolean;
}

export default function Header({ desktopOnly, mobileOnly }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isForceExpanded, setIsForceExpanded] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScrollEvent = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
        setIsForceExpanded(false);
      }

      // Jika header sedang dipaksa terbuka (isForceExpanded), tutup kembali
      // jika pengguna menggulir halaman lebih dari 30px
      if (Math.abs(currentScrollY - lastScrollY) > 30) {
        setIsForceExpanded(false);
        lastScrollY = currentScrollY;
      }
    };

    // Panggil langsung saat mount untuk menginisialisasi status scroll
    handleScrollEvent();

    window.addEventListener("scroll", handleScrollEvent);
    return () => window.removeEventListener("scroll", handleScrollEvent);
  }, []);

  const linksLeft = [
    { to: "/", label: "Home" },
    { to: "/#services", label: "Service" },
    { to: "/#products", label: "Products" },
  ];

  const linksRight = [
    { to: "/#outlets", label: "Outlets" },
    { to: "/#gallery", label: "Galerry" },
    { to: "/#contact", label: "Contact Us" },
  ];

  const allLinks = [...linksLeft, ...linksRight];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (to.startsWith("/#")) {
      const id = to.substring(2);
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", to);
      }
    } else if (to === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", "/");
    }
  };

  const showCollapsed = isScrolled && !isForceExpanded;

  return (
    <>
      {/* Desktop floating pill navbar (Node 12:784) - 1:1 Figma */}
      {!mobileOnly && (
        <div
          onClick={(e) => {
            if (showCollapsed) {
              e.preventDefault();
              setIsForceExpanded(true);
            }
          }}
          className={`fixed rounded-[110px] items-center pointer-events-auto hidden lg:flex z-50 transition-all duration-500 ease-in-out border ${
            showCollapsed
              ? "top-[20px] left-[calc(100%-128px)] translate-x-0 w-[80px] h-[80px] px-0 bg-brand-bg/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-[#b584ae]/20 justify-center cursor-pointer"
              : "top-[45px] left-1/2 -translate-x-1/2 w-[calc(100%-48px)] xl:w-[1245px] h-[93px] px-[66px] bg-brand-bg shadow-none border-transparent justify-between"
          }`}
        >
          {/* Left Menu (Node 12:786) */}
          <div
            className={`flex items-center gap-[34px] font-sans text-xl xl:text-2xl font-semibold text-brand-dark w-[430px] shrink-0 transition-all duration-500 ease-in-out ${
              showCollapsed
                ? "opacity-0 pointer-events-none w-0 h-0 overflow-hidden hidden"
                : "opacity-100"
            }`}
          >
            {linksLeft.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={(e) => handleScroll(e, link.to)}
                className="relative transition-opacity hover:opacity-85 text-brand-dark! after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:bg-brand-dark after:transition-transform after:duration-300 hover:after:scale-x-100 after:origin-left"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Center Logo (Node 12:790) */}
          <div
            className={`z-50 transition-all duration-500 ease-in-out ${
              showCollapsed
                ? "relative w-[60px] h-[60px] translate-x-0 translate-y-0 left-auto top-auto"
                : "absolute left-1/2 top-[51.5px] -translate-x-1/2 -translate-y-1/2 w-[126px] h-[126px]"
            }`}
          >
            <Link
              to="/"
              onClick={(e) => {
                if (showCollapsed) {
                  e.preventDefault();
                  setIsForceExpanded(true);
                } else {
                  handleScroll(e, "/");
                }
              }}
              className="block w-full h-full"
            >
              <img
                src={logoUrl}
                alt="Bali Beauty Logo"
                className="h-full w-full object-contain"
              />
            </Link>
          </div>

          {/* Right Menu (Node 12:791) */}
          <div
            className={`flex items-center gap-[34px] font-sans text-xl xl:text-2xl font-semibold text-brand-dark w-[430px] shrink-0 justify-end transition-all duration-500 ease-in-out ${
              showCollapsed
                ? "opacity-0 pointer-events-none w-0 h-0 overflow-hidden hidden"
                : "opacity-100"
            }`}
          >
            {linksRight.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={(e) => handleScroll(e, link.to)}
                className="relative transition-opacity hover:opacity-85 text-brand-dark! after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:bg-brand-dark after:transition-transform after:duration-300 hover:after:scale-x-100 after:origin-left"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Navbar */}
      {!desktopOnly && (
        <div
          onClick={(e) => {
            if (showCollapsed) {
              e.preventDefault();
              setIsForceExpanded(true);
            }
          }}
          className={`fixed z-50 flex items-center rounded-full backdrop-blur-md pointer-events-auto lg:hidden transition-all duration-500 ease-in-out animate-slide-down ${
            showCollapsed
              ? "top-0 mt-6 left-[calc(100%-84px)] translate-x-0 w-[60px] h-[60px] px-2 py-2 bg-brand-bg/95 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-[#b584ae]/20 justify-center cursor-pointer"
              : "top-0 mt-6 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] h-[56px] px-6 py-3 bg-brand-bg/95 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-transparent justify-between"
          }`}
        >
          <Link
            to="/"
            onClick={(e) => {
              if (showCollapsed) {
                e.preventDefault();
                setIsForceExpanded(true);
              } else {
                handleScroll(e, "/");
              }
            }}
            className={`flex items-center justify-center transition-all duration-500 ${
              showCollapsed ? "h-[44px] w-[44px]" : "h-10 w-10"
            }`}
          >
            <img
              src={logoUrl}
              alt="Bali Beauty Logo"
              className="h-full w-full object-contain"
            />
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`rounded-full p-2 text-brand-dark hover:bg-black/5 transition-all duration-500 ${
              showCollapsed ? "opacity-0 pointer-events-none w-0 h-0 p-0 overflow-hidden hidden" : "opacity-100"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      )}

      {/* Mobile Menu Drawer Overlay */}
      {!desktopOnly && isOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md transition-opacity lg:hidden">
          <div className="flex h-full flex-col bg-brand-bg px-6 pt-24 pb-12 shadow-2xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 rounded-full p-2 text-brand-dark hover:bg-black/5"
              aria-label="Close menu"
            >
              <X className="h-8 w-8" />
            </button>
            <div className="flex flex-col gap-6 text-center font-sans text-2xl font-semibold text-brand-dark mt-10">
              {allLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={(e) => {
                    setIsOpen(false);
                    handleScroll(e, link.to);
                  }}
                  className="py-2 hover:opacity-85 text-brand-dark!"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
