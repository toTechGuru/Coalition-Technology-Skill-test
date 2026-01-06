import Image from "next/image";
import { cn } from "@/lib/utils";

type IconProps = {
  src: string;
  alt: string;
  className?: string;
  size?: number;
  priority?: boolean;
};

export function Icon({ src, alt, className, size = 18, priority }: IconProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      priority={priority}
    />
  );
}


