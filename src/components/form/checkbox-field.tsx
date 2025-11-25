import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export function CheckboxField({
  label,
  checked,
  onChange,
  className,
}: CheckboxFieldProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Checkbox
        checked={checked}
        onCheckedChange={onChange}
        className="size-5"
      />
      <label className="text-base font-normal text-slate-800 cursor-pointer">
        {label}
      </label>
    </div>
  );
}
