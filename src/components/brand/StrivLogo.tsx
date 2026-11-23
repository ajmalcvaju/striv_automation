import Image from "next/image";
import { cn } from "@/lib/utils";

interface StrivLogoProps {
  variant?: "dark" | "light";
  className?: string;
  compact?: boolean;
}

export function StrivLogo({
  variant = "dark",
  className,
  compact = false,
}: StrivLogoProps) {
  const src =
    variant === "light"
      ? "/images/striv-logo-light.png"
      : "/images/striv-logo.png";

  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src={src}
        alt="STRIV AUTOMATION"
        width={270}
        height={82}
        priority
        className={cn(
          "w-auto object-contain",
          compact ? "h-8 sm:h-9" : "h-10 sm:h-11"
        )}
      />
    </span>
  );
}
