import { type ProductOption } from "./dynamic-options-field";
import { NumberField } from "./number-field";
import { Upload } from "lucide-react";

export interface StockVariant {
  id: string;
  combination: string; // e.g., "S - Red", "M - Blue"
  image: File | null;
  imagePreview: string | null;
  stock: string;
}

interface StockVariantTableProps {
  options: ProductOption[];
  variants: StockVariant[];
  unit: string;
  onChange: (variants: StockVariant[]) => void;
}

// Generate all combinations from options
function generateCombinations(options: ProductOption[]): string[] {
  if (options.length === 0) return ["Default"];

  const validOptions = options.filter(
    (opt) => opt.name && opt.values.some((v) => v)
  );

  if (validOptions.length === 0) return ["Default"];

  const combinations: string[] = [];

  function combine(current: string[], index: number) {
    if (index === validOptions.length) {
      combinations.push(current.join(" - "));
      return;
    }

    const option = validOptions[index];
    const validValues = option.values.filter((v) => v);

    for (const value of validValues) {
      combine([...current, value], index + 1);
    }
  }

  combine([], 0);
  return combinations.length > 0 ? combinations : ["Default"];
}

export function StockVariantTable({
  options,
  variants,
  unit,
  onChange,
}: StockVariantTableProps) {
  const combinations = generateCombinations(options);

  // Ensure we have variants for all combinations
  const ensureVariants = () => {
    const existingCombinations = new Set(variants.map((v) => v.combination));
    const newVariants = [...variants];
    let counter = 0;

    for (const combination of combinations) {
      if (!existingCombinations.has(combination)) {
        newVariants.push({
          id: `${combination}-${counter++}`,
          combination,
          image: null,
          imagePreview: null,
          stock: "0",
        });
      }
    }

    // Remove variants that no longer exist in combinations
    return newVariants.filter((v) =>
      combinations.includes(v.combination)
    );
  };

  const currentVariants = ensureVariants();

  // Only update if there are actual changes
  const hasChanges =
    currentVariants.length !== variants.length ||
    currentVariants.some(
      (cv, i) => cv.combination !== variants[i]?.combination
    );

  if (hasChanges) {
    onChange(currentVariants);
  }

  const handleStockChange = (id: string, stock: string) => {
    onChange(
      currentVariants.map((v) =>
        v.id === id ? { ...v, stock } : v
      )
    );
  };

  const handleImageChange = (id: string, file: File | null) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(
          currentVariants.map((v) =>
            v.id === id
              ? { ...v, image: file, imagePreview: reader.result as string }
              : v
          )
        );
      };
      reader.readAsDataURL(file);
    } else {
      onChange(
        currentVariants.map((v) =>
          v.id === id ? { ...v, image: null, imagePreview: null } : v
        )
      );
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="p-3 text-left text-sm font-semibold text-slate-700">
              Image
            </th>
            <th className="p-3 text-left text-sm font-semibold text-slate-700">
              Variant
            </th>
            <th className="p-3 text-left text-sm font-semibold text-slate-700">
              Initial Stock
            </th>
          </tr>
        </thead>
        <tbody>
          {currentVariants.map((variant) => (
            <tr key={variant.id} className="border-b border-slate-100">
              <td className="p-3">
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      handleImageChange(variant.id, file);
                    }}
                    className="hidden"
                    id={`image-${variant.id}`}
                  />
                  <label
                    htmlFor={`image-${variant.id}`}
                    className="flex h-16 w-16 cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 transition-colors hover:border-slate-400 hover:bg-slate-100"
                  >
                    {variant.imagePreview ? (
                      <img
                        src={variant.imagePreview}
                        alt={variant.combination}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Upload className="h-6 w-6 text-slate-400" />
                    )}
                  </label>
                </div>
              </td>
              <td className="p-3">
                <span className="font-medium text-slate-700">
                  {variant.combination}
                </span>
              </td>
              <td className="p-3">
                <div className="max-w-xs">
                  <NumberField
                    placeholder="0"
                    value={variant.stock}
                    onChange={(value) => handleStockChange(variant.id, value)}
                    suffix={unit || "Pcs"}
                    min={0}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {currentVariants.length === 0 && (
        <div className="py-8 text-center text-sm text-slate-500">
          Add options to create variants
        </div>
      )}
    </div>
  );
}
