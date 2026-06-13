import { Button } from './ui/button'
import WhatsAppButton from './WhatsAppButton'
import { cn } from '@/lib/utils'

interface OutletCardProps {
  name: string
  imageSrc: string
  address: string
  hours: string
  waPhone: string
  waMessage: string
  mapLink: string
  className?: string
}

export default function OutletCard({
  name,
  imageSrc,
  address,
  hours,
  waPhone,
  waMessage,
  mapLink,
  className
}: OutletCardProps) {
  return (
    <div className={cn("flex flex-col gap-5 w-full", className)}>
      {/* Gambar Cabang */}
      <div className="relative w-full aspect-4/5 lg:h-[654px] rounded-[20px] overflow-hidden shrink-0 shadow-sm">
        <img 
          src={imageSrc} 
          alt={name} 
          className="absolute inset-0 w-full h-full object-cover" 
        />
      </div>

      {/* Konten Text */}
      <div className="flex flex-col gap-4 lg:gap-[20px] items-start w-full">
        <h3 className="font-sans font-semibold text-2xl lg:text-[32px] text-brand-dark tracking-tight leading-tight capitalize">
          {name}
        </h3>

        {/* Info Lokasi & Jam Buka */}
        <div className="flex flex-col gap-3 lg:gap-[10px] items-start w-full">
          {/* Lokasi */}
          <div className="flex gap-2 lg:gap-[6px] items-start w-full">
            <img 
              src="/map-pin.png" 
              alt="Location" 
              className="w-6 h-6 lg:w-[30px] lg:h-[30px] shrink-0 object-contain" 
            />
            <p className="font-sans font-medium text-lg lg:text-[24px] text-brand-dark/90 leading-snug tracking-tight m-0">
              {address}
            </p>
          </div>
          {/* Jam */}
          <div className="flex gap-2 lg:gap-[6px] items-center w-full">
            <img 
              src="/clock.png" 
              alt="Hours" 
              className="w-6 h-6 lg:w-[30px] lg:h-[30px] shrink-0 object-contain" 
            />
            <p className="font-sans font-medium text-lg lg:text-[24px] text-brand-dark/90 leading-snug tracking-tight m-0">
              {hours}
            </p>
          </div>
        </div>

        {/* Kumpulan Tombol Action */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 2xl:grid-cols-2 gap-3 lg:gap-[10px] w-full mt-2">
          {/* WhatsApp booking button with dark outline */}
          <WhatsAppButton 
            phone={waPhone}
            message={waMessage}
            className="w-full min-h-[52px] lg:min-h-[60px] h-auto py-2 text-sm lg:text-[16px] font-sans font-medium uppercase tracking-wider gap-2 border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-brand-bg transition-all duration-300 whitespace-normal text-center leading-tight"
            arrowClassName="brightness-0 group-hover/button:brightness-100"
            wrapperClassName="w-full"
          />
          
          {/* See Location link with dark outline */}
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full"
          >
            <Button
              variant="outline-capsule"
              className="w-full min-h-[52px] lg:min-h-[60px] h-auto py-2 text-sm lg:text-[16px] font-sans font-medium uppercase tracking-wider gap-2 border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-brand-bg shadow-sm transition-all duration-300 whitespace-normal text-center leading-tight"
            >
              See Location
              <img
                src="/arrow.svg"
                alt="Arrow icon"
                className="h-4 w-4 shrink-0 rotate-45 transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1 brightness-0 group-hover/button:brightness-100"
              />
            </Button>
          </a>
        </div>
      </div>
    </div>
  )
}
