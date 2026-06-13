import { Button } from './ui/button'
import { cn } from '@/lib/utils'

interface WhatsAppButtonProps {
  className?: string
  phone?: string
  message?: string
  arrowClassName?: string
  wrapperClassName?: string
}

export default function WhatsAppButton({
  className,
  phone = "6281234567890",
  message = "Hello Bali Beauty, I would like to book an appointment.",
  arrowClassName,
  wrapperClassName
}: WhatsAppButtonProps) {
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("block", wrapperClassName || "w-fit")}
    >
      <Button
        variant="outline-capsule"
        className={className}
      >
        Book via WhatsApp
        <img
          src="/arrow.svg"
          alt="Arrow icon"
          className={cn("h-4 w-4 shrink-0 rotate-45 transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1", arrowClassName)}
        />
      </Button>
    </a>
  )
}
