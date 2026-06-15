import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  label?: string;
  className?: string;
};

function StatusBadge({ label = "Working", className }: StatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-primary/20 bg-primary/10 text-primary gap-1.5 px-2 py-0.5 shadow-none transition-none",
        className
      )}
    >
      <span className="relative flex size-1.5">
        <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
        <span className="bg-primary relative inline-flex size-1.5 rounded-full" />
      </span>
      {label}
    </Badge>
  );
}

export { StatusBadge };
