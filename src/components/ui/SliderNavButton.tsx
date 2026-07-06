import { cn } from "@/lib/utils";

interface SliderNavButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "left" | "right";
  variant?: "desktop" | "mobile";
}

export function SliderNavButton({ direction, variant = "desktop", disabled, className, ...props }: SliderNavButtonProps) {
  const isLeft = direction === "left";
  const isDesktop = variant === "desktop";
  const sizeClass = isDesktop ? "w-[50px] h-[50px]" : "w-12 h-12";
  
  return (
    <button
      disabled={disabled}
      className={cn(
        "rounded-full flex items-center justify-center transition-all border-none relative bg-transparent",
        sizeClass,
        disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer active:scale-95",
        className
      )}
      aria-label={isLeft ? "Previous Slide" : "Next Slide"}
      {...props}
    >
      <img
        src={isLeft ? "/products/prev-btn-new.svg" : "/products/next-btn-new.svg"}
        alt={isLeft ? "prev" : "next"}
        className={cn(
          sizeClass,
          isLeft && "transform -scale-x-100"
        )}
      />
    </button>
  );
}
