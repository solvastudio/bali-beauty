import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import { useBranchModal } from '@/context/BranchModalContext'

interface WhatsAppButtonProps {
  className?: string
  phone?: string
  message?: string
  arrowClassName?: string
  wrapperClassName?: string
  theme?: "light" | "dark" // "light" (for dark backgrounds like Hero), "dark" (for light backgrounds like CTA and Outlets)
  directWA?: boolean
}

export default function WhatsAppButton({
  className,
  phone = "6281239310173",
  message = "Hello Bali Beauty, I would like to book an appointment.",
  arrowClassName,
  wrapperClassName,
  theme = "light",
  directWA = false
}: WhatsAppButtonProps) {
  const { openModal } = useBranchModal()
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

  // Encapsulated default styles depending on theme
  const buttonStyles = theme === "light"
    ? "border-2 border-brand-bg bg-transparent text-brand-bg hover:bg-brand-bg hover:text-brand-dark shadow-[0px_2px_6px_rgba(181,132,174,0.08),0px_6px_16px_rgba(181,132,174,0.12)]"
    : "border-2 border-brand-dark bg-transparent text-brand-dark hover:bg-brand-dark hover:text-[#f6ebdd] shadow-[0px_2px_6px_rgba(181,132,174,0.08),0px_6px_16px_rgba(181,132,174,0.12)]";

  const arrowStyles = theme === "light"
    ? ""
    : "brightness-0 group-hover/button:brightness-0 group-hover/button:invert";

  const renderButton = () => (
    <Button
      variant="outline-capsule"
      className={cn(
        "rounded-full font-sans font-medium uppercase tracking-wider gap-2 cursor-pointer transition-all duration-300",
        buttonStyles,
        className
      )}
      onClick={!directWA ? (e) => {
        e.preventDefault();
        openModal();
      } : undefined}
    >
      Book via WhatsApp
      <img
        src="/arrow.svg"
        alt="Arrow icon"
        className={cn(
          "h-4 w-4 shrink-0 rotate-45 transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1",
          arrowStyles,
          arrowClassName
        )}
      />
    </Button>
  )

  if (directWA) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("block", wrapperClassName || "w-fit")}
      >
        {renderButton()}
      </a>
    )
  }

  return (
    <div className={cn("block", wrapperClassName || "w-fit")}>
      {renderButton()}
    </div>
  )
}

