import { cn } from "@/lib/utils";

interface RadioOption {
  label: string;
  value: string;
}

interface RadioGroupFieldProps {
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function RadioGroupField({
  options,
  value,
  onChange,
  className,
}: RadioGroupFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer items-center gap-2"
        >
          <div className="relative flex items-center">
            <input
              type="radio"
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              className="peer sr-only"
            />
            <div className="size-4 rounded-full border border-slate-200 bg-white peer-checked:border-slate-800 peer-checked:bg-white" />
            <div className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-800 opacity-0 peer-checked:opacity-100" />
          </div>
          <span className="text-base font-medium leading-[14px] text-slate-800">
            {option.label}
          </span>
        </label>
      ))}
    </div>
  );
}
