import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  imageSrc: string;
  className?: string;
  imageClassName?: string;
}

export default function ServiceCard({
  title,
  description,
  imageSrc,
  className,
  imageClassName,
}: ServiceCardProps) {
  return (
    <div className={cn("flex flex-col gap-3 lg:gap-[10px] w-full", className)}>
      {/* Gambar Layanan */}
      <div className={cn("relative w-full rounded-[20px] overflow-hidden shadow-sm shrink-0", imageClassName)}>
        <img
          src={imageSrc}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Konten Text */}
      <div className="flex flex-col gap-[7px] w-full items-start">
        <h3 className="font-sans font-bold text-xl md:text-2xl lg:text-[32px] text-brand-dark tracking-tight leading-tight capitalize">
          {title}
        </h3>
        <p className="font-sans font-medium text-sm md:text-base lg:text-[24px] text-brand-dark/80 tracking-tight leading-snug">
          {description}
        </p>
      </div>
    </div>
  );
}
