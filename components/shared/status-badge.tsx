import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  label?: string;
  className?: string;
  size?: "default" | "small" | "responsive";
};

function StatusBadge({ label = "Working", className, size = "default" }: StatusBadgeProps) {
  const sizeClasses = {
    default: "px-2 py-0.5 text-xs gap-1.5",
    small: "px-1.5 py-0 text-[10px] h-[18px] gap-1",
    responsive:
      "px-1.5 py-0 text-[9px] h-[18px] gap-1 sm:h-auto sm:px-2 sm:py-0.5 sm:text-[10px] sm:gap-1.5",
  };

  const dotClasses = {
    default: "size-1.5",
    small: "size-1",
    responsive: "size-1 sm:size-1.5",
  };

  return (
    <Badge
      variant="outline"
      className={cn(
        "border-primary/20 bg-primary/10 text-primary shadow-none transition-none",
        sizeClasses[size],
        className
      )}
    >
      <span className={cn("relative flex shrink-0", dotClasses[size])}>
        <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
        <span className={cn("bg-primary relative inline-flex rounded-full", dotClasses[size])} />
      </span>
      {label}
    </Badge>
  );
}

export { StatusBadge };
