import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface TextFieldProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function TextField({
  placeholder,
  value,
  onChange,
  className,
}: TextFieldProps) {
  return (
    <Input
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "rounded-lg border border-gray-300 bg-white px-4 py-3 text-base placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-slate-400",
        className
      )}
    />
  );
}
