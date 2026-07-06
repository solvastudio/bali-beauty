import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { detailedServices, categorySubheaders } from "../data/detailedServices";
import ServiceCatalogCard from "../components/ServiceCatalogCard";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  component: ServicesCatalogPage,
});

const categories = ["Hair Care", "Nails", "Eyelash", "Facial", "Massage", "Waxing"];

function ServicesCatalogPage() {
  const [activeCategory, setActiveCategory] = useState("Hair Care");

  return (
    <main className="w-full px-6 md:px-12 lg:px-[50px] overflow-x-hidden bg-[#fef8fc]">
      
      {/* 1. Hero / Header Section */}
      <section className="pt-20 lg:pt-32 pb-16 w-full max-w-[1622px] mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 border-b border-[#b584ae]/20">
        
        {/* Giant Title */}
        <div className="flex flex-col items-start leading-none text-[#1a191d]">
          <h1 className="font-sans font-medium text-[64px] sm:text-[100px] md:text-[150px] xl:text-[216px] tracking-tighter m-0 uppercase lg:normal-case">
            Our
          </h1>
          <h1 className="font-sans font-medium text-[64px] sm:text-[100px] md:text-[150px] xl:text-[216px] tracking-tighter m-0 text-left lg:text-right w-full uppercase lg:normal-case mt-[-10px] sm:mt-[-20px] xl:mt-[-40px]">
            Service
          </h1>
        </div>

        {/* Subtitle */}
        <div className="flex flex-col gap-4 max-w-[391px] lg:mb-6">
          <p className="font-sans font-medium text-2xl lg:text-[32px] text-brand-dark leading-tight tracking-tight">
            Temukan <span className="font-accent italic text-[#524950] font-medium">Perawatan</span> yang Tepat
          </p>
          <p className="font-sans font-normal text-base lg:text-[20px] text-black/70 leading-relaxed tracking-tight">
            Dari hair care hingga beauty treatment, semua layanan kami disesuaikan dengan kebutuhan dan gaya yang diinginkan.
          </p>
        </div>

      </section>

      {/* 2. Tabs & Catalog Section */}
      <section className="py-16 w-full max-w-[1622px] mx-auto flex flex-col items-center gap-12 lg:gap-[100px]">
        
        {/* Category Tabs */}
        <div className="w-full overflow-x-auto scrollbar-none mb-4 mx-[-24px] px-6 md:mx-0 md:px-0">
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
                      ? "bg-[#b584ae] text-[#fef8fc] font-semibold border-[#b584ae] shadow-md shadow-brand-accent/20"
                      : "bg-transparent text-brand-dark font-medium border-[#b584ae]/40 hover:border-[#b584ae] hover:bg-[#b584ae]/5"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-header Kategori */}
        <div className="flex flex-col gap-2 items-center text-center max-w-[652px]">
          <span className="font-sans font-medium text-sm lg:text-[20px] text-[#b584ae] tracking-wider uppercase">
            {activeCategory}
          </span>
          <h2 className="font-sans font-normal text-2xl sm:text-3xl lg:text-[40px] tracking-tight text-[#090909]">
            <span className="text-[#524950]">Sentuhan Terbaik untuk </span>
            <span className="font-accent italic text-[#524950] font-medium">
              {activeCategory === "Hair Care" ? "Rambutmu" : activeCategory}
            </span>
          </h2>
        </div>

        {/* Service Catalog List */}
        <div className="flex flex-col gap-10 lg:gap-[60px] w-full items-center">
          {detailedServices[activeCategory]?.map((service) => (
            <ServiceCatalogCard key={service.id} service={service} />
          ))}
          {(!detailedServices[activeCategory] || detailedServices[activeCategory].length === 0) && (
            <div className="text-center py-20">
              <p className="text-xl text-black/60 font-sans">Belum ada data untuk kategori ini.</p>
            </div>
          )}
        </div>

      </section>

      {/* 3. Global Call To Action & Footer */}
      <Cta />
      <Footer />

    </main>
  );
}
