import { useState } from "react";
import { type DetailedService } from "../data/detailedServices";
import WhatsAppButton from "./WhatsAppButton";
import { cn } from "@/lib/utils";

interface ServiceCatalogCardProps {
  service: DetailedService;
}

const benefitIcons = [
  "/services/icon-user-female.png",
  "/services/icon-woman-combing-hair.png",
  "/services/icon-spa-flower.png",
];

export default function ServiceCatalogCard({ service }: ServiceCatalogCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const hasMultipleImages = service.images.length > 1;

  return (
    <div className="bg-[#b584ae]/10 rounded-[30px] lg:rounded-[40px] p-6 lg:p-[24px] w-full flex flex-col lg:flex-row gap-6 lg:gap-[30px] items-stretch transition-all duration-300 hover:shadow-lg">
      
      {/* Left Column: Image or Carousel */}
      <div className="relative w-full lg:w-[45%] min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] xl:min-h-[757px] rounded-[16px] overflow-hidden shrink-0">
        <img
          src={service.images[currentImageIndex]}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Carousel Dot Indicators */}
        {hasMultipleImages && (
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-10">
            {service.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-300 cursor-pointer",
                  index === currentImageIndex
                    ? "bg-[#b584ae] scale-110"
                    : "bg-white/60 hover:bg-white"
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Right Column: Details & CTA */}
      <div className="w-full lg:w-[55%] flex flex-col justify-between items-start gap-8 lg:py-4">
        
        <div className="flex flex-col items-start gap-4 lg:gap-6 w-full">
          {/* Title */}
          <h3 className="font-sans font-medium text-3xl lg:text-[40px] tracking-tight text-[#090909] leading-tight">
            {service.title}
          </h3>

          {/* Description */}
          <p className="font-sans font-normal text-base lg:text-[24px] text-black/80 tracking-tight leading-relaxed lg:leading-[36px]">
            {service.description}
          </p>

          {/* Benefits/Cocok untuk List */}
          {service.benefits && service.benefits.length > 0 && (
            <div className="flex flex-col items-start gap-4 w-full">
              <span className="font-sans font-medium text-base lg:text-[24px] text-black tracking-tight">
                {service.title === "Smoothing" ? "Cocok untuk:" : "Manfaat:"}
              </span>
              <div className="flex flex-col gap-4 items-start w-full">
                {service.benefits.map((benefit, index) => {
                  const iconSrc = benefitIcons[index % benefitIcons.length];
                  return (
                    <div key={benefit} className="flex gap-[10px] items-center text-left">
                      <img
                        src={iconSrc}
                        alt="Benefit Icon"
                        className="w-7 h-7 lg:w-[30px] lg:h-[30px] object-contain shrink-0"
                      />
                      <span className="font-sans font-normal text-base lg:text-[24px] text-brand-dark tracking-tight">
                        {benefit}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Single Tag Group */}
          {service.tags && service.tags.length > 0 && (
            <div className="flex flex-col items-start gap-3 w-full">
              {service.tagLabel && (
                <span className="font-sans font-normal text-base lg:text-[24px] text-black tracking-tight capitalize">
                  {service.tagLabel}
                </span>
              )}
              <div className="flex flex-wrap gap-2 lg:gap-[20px] w-full">
                {service.tags.map((tag) => (
                  <div
                    key={tag}
                    className="border border-[#b584ae] rounded-full px-5 py-2 lg:px-[36px] lg:py-[12px] font-sans font-normal text-sm lg:text-[20px] text-brand-dark tracking-tight whitespace-nowrap"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Multiple Tag Groups (e.g. Hair Coloring) */}
          {service.tagGroups && service.tagGroups.length > 0 && (
            <div className="flex flex-col items-start gap-5 w-full">
              {service.tagGroups.map((group) => (
                <div key={group.label} className="flex flex-col items-start gap-3 w-full">
                  <span className="font-sans font-normal text-base lg:text-[24px] text-black tracking-tight capitalize">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-2 lg:gap-[20px] w-full">
                    {group.tags.map((tag) => (
                      <div
                        key={tag}
                        className="border border-[#b584ae] rounded-full px-5 py-2 lg:px-[36px] lg:py-[12px] font-sans font-normal text-sm lg:text-[20px] text-brand-dark tracking-tight whitespace-nowrap"
                      >
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* WhatsApp Booking CTA */}
        <WhatsAppButton
          theme="dark"
          message={`Hello Bali Beauty, I would like to book a ${service.title} appointment.`}
          className="lg:h-[60px] lg:px-8 text-sm lg:text-[16px]"
        />

      </div>

    </div>
  );
}
