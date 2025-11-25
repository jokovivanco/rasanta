import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextField } from "./text-field";
import { FormField } from "./form-field";

export interface ProductOption {
  id: string;
  name: string; // e.g., "Size", "Color"
  values: string[]; // e.g., ["S", "M", "L"], ["Red", "Blue"]
}

interface DynamicOptionsFieldProps {
  options: ProductOption[];
  onChange: (options: ProductOption[]) => void;
}

export function DynamicOptionsField({
  options,
  onChange,
}: DynamicOptionsFieldProps) {
  const addOption = () => {
    const newOption: ProductOption = {
      id: Date.now().toString(),
      name: "",
      values: [""],
    };
    onChange([...options, newOption]);
  };

  const removeOption = (id: string) => {
    onChange(options.filter((opt) => opt.id !== id));
  };

  const updateOptionName = (id: string, name: string) => {
    onChange(
      options.map((opt) => (opt.id === id ? { ...opt, name } : opt))
    );
  };

  const updateOptionValue = (optionId: string, index: number, value: string) => {
    onChange(
      options.map((opt) =>
        opt.id === optionId
          ? {
              ...opt,
              values: opt.values.map((v, i) => (i === index ? value : v)),
            }
          : opt
      )
    );
  };

  const addOptionValue = (optionId: string) => {
    onChange(
      options.map((opt) =>
        opt.id === optionId ? { ...opt, values: [...opt.values, ""] } : opt
      )
    );
  };

  const removeOptionValue = (optionId: string, index: number) => {
    onChange(
      options.map((opt) =>
        opt.id === optionId
          ? { ...opt, values: opt.values.filter((_, i) => i !== index) }
          : opt
      )
    );
  };

  return (
    <div className="space-y-4">
      {options.map((option) => (
        <div
          key={option.id}
          className="rounded-lg border border-slate-200 bg-slate-50 p-4"
        >
          <div className="mb-3 flex items-start gap-2">
            <div className="flex-1">
              <FormField label="Option Name (e.g., Size, Color)">
                <TextField
                  placeholder="Option name"
                  value={option.name}
                  onChange={(value) => updateOptionName(option.id, value)}
                />
              </FormField>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => removeOption(option.id)}
              className="mt-8 h-10 w-10 p-0 text-red-500 hover:bg-red-50 hover:text-red-600"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-700">Values:</p>
            {option.values.map((value, index) => (
              <div key={index} className="flex items-center gap-2">
                <TextField
                  placeholder={`Value ${index + 1} (e.g., S, M, L)`}
                  value={value}
                  onChange={(v) => updateOptionValue(option.id, index, v)}
                />
                {option.values.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeOptionValue(option.id, index)}
                    className="h-10 w-10 p-0 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => addOptionValue(option.id)}
              className="w-full border-dashed"
            >
              <Plus className="mr-1 h-4 w-4" />
              Add Value
            </Button>
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={addOption}
        className="w-full border-dashed border-slate-300"
      >
        <Plus className="mr-2 h-4 w-4" />
        Add Option (Size, Color, etc.)
      </Button>
    </div>
  );
}
