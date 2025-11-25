import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FormField,
  TextField,
  NumberField,
  RadioGroupField,
  TextareaField,
  FileUploadField,
  CheckboxField,
  DynamicOptionsField,
  StockVariantTable,
  type ProductOption,
  type StockVariant,
} from "@/components/form";

export const Route = createFileRoute("/_authenticated/products/add")({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      storeId: (search.storeId as string) || "",
    };
  },
});

const statusOptions = [
  { label: "Active", value: "active" },
  { label: "Non Active", value: "non-active" },
];

const unitOptions = [
  { label: "Pcs", value: "pcs" },
  { label: "Kg", value: "kg" },
  { label: "Liter", value: "liter" },
  { label: "Box", value: "box" },
];

function RouteComponent() {
  const navigate = useNavigate();
  const { storeId } = useSearch({ from: "/_authenticated/products/add" });

  const [formData, setFormData] = useState({
    status: "active",
    title: "",
    description: "",
    media: null as File | null,
    price: "",
    trackStock: true,
    sku: "",
    barcode: "",
    unit: "pcs",
  });

  const [options, setOptions] = useState<ProductOption[]>([]);
  const [stockVariants, setStockVariants] = useState<StockVariant[]>([]);

  const handleSubmit = () => {
    console.log("Product data:", {
      ...formData,
      storeId,
      options,
      stockVariants,
    });
    // Navigate back to products page after submit
    navigate({ to: "/products" });
  };

  const handleCancel = () => {
    navigate({ to: "/products" });
  };

  const selectedUnit =
    unitOptions.find((u) => u.value === formData.unit)?.label || "Pcs";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleCancel}
          className="flex size-10 items-center justify-center rounded-lg border border-slate-300 hover:bg-slate-50"
        >
          <ArrowLeft className="size-5" />
        </button>
        <h1 className="text-2xl font-semibold text-slate-800">Add Product</h1>
      </div>

      {/* Form */}
      <div className="rounded-lg border border-slate-200 bg-white p-8">
        <div className="space-y-8">
          {/* Status */}
          <FormField label="Status" required>
            <RadioGroupField
              options={statusOptions}
              value={formData.status}
              onChange={(value) => setFormData({ ...formData, status: value })}
            />
          </FormField>

          {/* Store Info */}
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-600">
              <span className="font-medium">Store:</span>{" "}
              {storeId || "Not selected"}
            </p>
          </div>

          {/* Title */}
          <FormField label="Title" required>
            <TextField
              placeholder="Enter product title"
              value={formData.title}
              onChange={(value) => setFormData({ ...formData, title: value })}
            />
          </FormField>

          {/* Description */}
          <FormField label="Description">
            <TextareaField
              placeholder="Enter product description"
              value={formData.description}
              onChange={(value) =>
                setFormData({ ...formData, description: value })
              }
              rows={4}
            />
          </FormField>

          {/* Media */}
          <FormField label="Media">
            <FileUploadField
              value={formData.media}
              onChange={(file) => setFormData({ ...formData, media: file })}
              accept="image/*"
              maxSizeMB={5}
            />
          </FormField>

          {/* Price */}
          <FormField label="Price (€)" required>
            <NumberField
              placeholder="0.00"
              value={formData.price}
              onChange={(value) => setFormData({ ...formData, price: value })}
              prefix="€"
              step="0.01"
              min={0}
            />
          </FormField>

          {/* Options (Size, Color, etc) */}
          <div className="border-t border-slate-200 pt-6">
            <FormField label="Options (Size, Color, etc)">
              <DynamicOptionsField options={options} onChange={setOptions} />
            </FormField>
          </div>

          {/* Track Stock */}
          <div className="border-t border-slate-200 pt-6">
            <CheckboxField
              label="Track this product stock"
              checked={formData.trackStock}
              onChange={(checked) =>
                setFormData({ ...formData, trackStock: checked })
              }
            />
          </div>

          {/* Inventory Details (shown only if tracking stock) */}
          {formData.trackStock && (
            <div className="space-y-6 rounded-lg border border-slate-200 bg-slate-50 p-6">
              <div className="grid gap-6 md:grid-cols-3">
                <FormField label="SKU">
                  <TextField
                    placeholder="Enter SKU"
                    value={formData.sku}
                    onChange={(value) =>
                      setFormData({ ...formData, sku: value })
                    }
                  />
                </FormField>

                <FormField label="Barcode">
                  <TextField
                    placeholder="Enter barcode"
                    value={formData.barcode}
                    onChange={(value) =>
                      setFormData({ ...formData, barcode: value })
                    }
                  />
                </FormField>

                <FormField label="Units">
                  <RadioGroupField
                    options={unitOptions}
                    value={formData.unit}
                    onChange={(value) =>
                      setFormData({ ...formData, unit: value })
                    }
                  />
                </FormField>
              </div>

              {/* Initial Stock Table */}
              <div className="border-t border-slate-300 pt-6">
                <h3 className="mb-4 text-base font-semibold text-slate-800">
                  Initial Stock
                </h3>
                <StockVariantTable
                  options={options}
                  variants={stockVariants}
                  unit={selectedUnit}
                  onChange={setStockVariants}
                />
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-8 flex items-center justify-end gap-4">
          <Button
            variant="outline"
            onClick={handleCancel}
            className="rounded-lg border-[1.5px] border-slate-500 px-[15px] py-3 text-lg text-slate-500 hover:bg-slate-50 hover:text-slate-600"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="rounded-lg bg-slate-800 px-[15px] py-3 text-lg text-white hover:bg-slate-700"
          >
            Save Product
          </Button>
        </div>
      </div>
    </div>
  );
}
