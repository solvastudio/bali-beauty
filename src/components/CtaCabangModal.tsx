import { X, MapPin, Clock } from "lucide-react";
import { useBranchModal } from "@/context/BranchModalContext";
import WhatsAppButton from "./WhatsAppButton";
import { useEffect } from "react";

const branchesData = [
  {
    id: "ijogading",
    name: "Cabang Ijogading",
    address: "Pasar Ijogading, Negara",
    hours: "08.00 – 20.00",
    image: "/outlet-placeholder.png",
    waPhone: "6285737489400",
    waMessage: "Halo Bali Beauty Cabang Ijogading, saya ingin memesan layanan hair treatment.",
    mapLink: "https://share.google/f4wYgwvnK8LsgD2No",
  },
  {
    id: "yehmbang",
    name: "Cabang Yehmbang",
    address: "Jalan Raya Denpasar-Gilimanuk, Yehmbang",
    hours: "08.00 – 20.00",
    image: "/outlet-placeholder.png",
    waPhone: "6285737489400",
    waMessage: "Halo Bali Beauty Cabang Yehmbang, saya ingin memesan layanan hair treatment.",
    mapLink: "https://share.google/tsKNQmC11McePrA2U",
  },
  {
    id: "mambal",
    name: "Cabang Mambal",
    address: "Jalan Raya Mambal, Abiansemal, Badung",
    hours: "08.00 – 20.00",
    image: "/outlet-placeholder.png",
    waPhone: "6281239310173",
    waMessage: "Halo Bali Beauty Cabang Mambal, saya ingin memesan layanan hair treatment.",
    mapLink: "https://share.google/kUKLK8GRKOiTK8nbQ",
  },
];

export default function CtaCabangModal() {
  const { isOpen, closeModal } = useBranchModal();

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-8 lg:p-12 overflow-y-auto"
      onClick={closeModal}
    >
      <div 
        className="relative bg-[#fef8fc] rounded-[30px] p-6 md:p-10 lg:p-[60px] w-full max-w-[1728px] max-h-[90vh] overflow-y-auto flex flex-col gap-6 md:gap-[30px] shadow-2xl animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Header */}
        <div className="flex justify-end w-full">
          <button 
            onClick={closeModal}
            className="flex items-center justify-center p-2 rounded-full bg-brand-dark/5 hover:bg-brand-dark/10 text-brand-dark transition-all duration-200 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="size-6 md:size-8" />
          </button>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-[19px] w-full">
          {branchesData.map((branch) => (
            <div 
              key={branch.id} 
              className="group relative flex flex-col justify-end h-[480px] sm:h-[550px] lg:h-[659px] rounded-[20px] overflow-hidden w-full shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {/* Branch Image */}
              <img 
                src={branch.image} 
                alt={branch.name} 
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              
              {/* Glassmorphism Text Overlay */}
              <div className="relative backdrop-blur-[35px] bg-[rgba(187,148,87,0.06)] border border-white/10 p-5 md:p-[24px] lg:pt-[35px] lg:pb-[21px] rounded-[20px] m-4 sm:m-6 flex flex-col gap-3 lg:gap-[12px] shadow-sm select-none">
                
                {/* Branch Name */}
                <h3 className="font-sans font-bold text-2xl lg:text-[36px] text-[#fef8fc] leading-tight tracking-tight capitalize m-0">
                  {branch.name}
                </h3>
                
                {/* Location */}
                <a
                  href={branch.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-[9px] items-start text-[#fef8fc] hover:underline cursor-pointer group/loc"
                >
                  <MapPin className="size-5 shrink-0 transition-transform group-hover/loc:scale-110" />
                  <p className="font-sans font-medium text-sm lg:text-[20px] leading-normal tracking-tight m-0 text-left">
                    {branch.address}
                  </p>
                </a>
                
                {/* Working Hours */}
                <div className="flex gap-[9px] items-center text-[#fef8fc]">
                  <Clock className="size-5 shrink-0" />
                  <p className="font-sans font-medium text-sm lg:text-[20px] leading-normal tracking-tight m-0">
                    {branch.hours}
                  </p>
                </div>
                
                {/* Book Action Button */}
                <WhatsAppButton 
                  phone={branch.waPhone}
                  message={branch.waMessage}
                  theme="light"
                  directWA={true}
                  className="w-full min-h-[50px] h-auto text-sm lg:text-[16px] border-2 border-white text-white hover:bg-white hover:text-brand-dark transition-all duration-300"
                  wrapperClassName="w-full mt-2"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
