import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface TextareaFieldProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  className?: string;
}

export function TextareaField({
  placeholder,
  value,
  onChange,
  rows = 4,
  className,
}: TextareaFieldProps) {
  return (
    <Textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className={cn(
        "rounded-lg border border-gray-300 bg-white px-4 py-3 text-base placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-slate-400",
        className
      )}
    />
  );
}
