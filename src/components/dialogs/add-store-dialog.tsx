import { useState } from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/form/form-field";
import { TextField } from "@/components/form/text-field";
import { RadioGroupField } from "@/components/form/radio-group-field";

interface AddStoreDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const sourceOptions = [
  { label: "Individual", value: "Individual" },
  { label: "Shopify", value: "Shopify" },
  { label: "Other", value: "Other" },
];

export function AddStoreDialog({ open, onOpenChange }: AddStoreDialogProps) {
  const [formData, setFormData] = useState({
    storeName: "",
    address: "",
    source: "Shopify",
    storeUrl: "",
    apiToken: "",
  });

  const handleSubmit = () => {
    console.log("Form data:", formData);
    onOpenChange(false);
    setFormData({
      storeName: "",
      address: "",
      source: "Shopify",
      storeUrl: "",
      apiToken: "",
    });
  };

  const handleCancel = () => {
    onOpenChange(false);
    setFormData({
      storeName: "",
      address: "",
      source: "Shopify",
      storeUrl: "",
      apiToken: "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="max-w-[747px] gap-5 rounded-[15px] p-0 sm:max-w-[747px]"
        showCloseButton={false}
      >
        <DialogHeader className="flex-row items-center justify-between gap-[214px] px-10 pt-[30px]">
          <DialogTitle className="text-xl font-semibold text-slate-800">
            Add New Store
          </DialogTitle>
          <button
            onClick={handleCancel}
            className="size-6 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none"
          >
            <X className="size-6" />
            <span className="sr-only">Close</span>
          </button>
        </DialogHeader>

        <div className="flex flex-col gap-5 px-10">
          <FormField label="Store Name" required>
            <TextField
              placeholder="Store Name"
              value={formData.storeName}
              onChange={(value) =>
                setFormData({ ...formData, storeName: value })
              }
            />
          </FormField>

          <FormField label="Address" required>
            <TextField
              placeholder="Address"
              value={formData.address}
              onChange={(value) =>
                setFormData({ ...formData, address: value })
              }
            />
          </FormField>

          <FormField label="Source" required>
            <RadioGroupField
              options={sourceOptions}
              value={formData.source}
              onChange={(value) => setFormData({ ...formData, source: value })}
            />
          </FormField>

          <FormField label="Store URL" required>
            <TextField
              placeholder="Store URL"
              value={formData.storeUrl}
              onChange={(value) =>
                setFormData({ ...formData, storeUrl: value })
              }
            />
          </FormField>

          <FormField label="Api Token" required>
            <TextField
              placeholder="API Token"
              value={formData.apiToken}
              onChange={(value) =>
                setFormData({ ...formData, apiToken: value })
              }
            />
          </FormField>
        </div>

        <div className="flex items-center justify-between gap-[108px] px-10 pb-[30px]">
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
            Save & Connect
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
