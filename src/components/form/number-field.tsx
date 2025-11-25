import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface NumberFieldProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: string;
  className?: string;
}

export function NumberField({
  placeholder,
  value,
  onChange,
  prefix,
  suffix,
  min,
  max,
  step = "1",
  className,
}: NumberFieldProps) {
  return (
    <div className="relative flex items-center">
      {prefix && (
        <span className="absolute left-4 text-base text-gray-600">{prefix}</span>
      )}
      <Input
        type="number"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        min={min}
        max={max}
        step={step}
        className={cn(
          "rounded-lg border border-gray-300 bg-white py-3 text-base placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-slate-400",
          prefix ? "pl-8 pr-4" : "px-4",
          suffix ? "pr-16" : "",
          className
        )}
      />
      {suffix && (
        <span className="absolute right-4 text-base text-gray-600">{suffix}</span>
      )}
    </div>
  );
}
