import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function FormField({
  label,
  required = false,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex gap-2">
        <span className="text-base font-medium text-black">{label}</span>
        {required && <span className="text-base font-medium text-red-500">*</span>}
      </div>
      {children}
    </div>
  );
}
