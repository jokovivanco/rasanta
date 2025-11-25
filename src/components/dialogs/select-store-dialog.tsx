import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/form/form-field";
import { SelectField } from "@/components/form/select-field";

interface SelectStoreDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Dummy store options - nanti bisa diganti dengan data dari API
const storeOptions = [
  { label: "Aris Candle", value: "store-1" },
  { label: "Budi Shop", value: "store-2" },
  { label: "Citra Store", value: "store-3" },
  { label: "Dewi Mart", value: "store-4" },
];

export function SelectStoreDialog({
  open,
  onOpenChange,
}: SelectStoreDialogProps) {
  const navigate = useNavigate();
  const [selectedStore, setSelectedStore] = useState("");

  const handleNext = () => {
    if (selectedStore) {
      onOpenChange(false);
      // Navigate to add product page with selected store
      navigate({
        to: "/products/add",
        search: { storeId: selectedStore },
      });
    }
  };

  const handleCancel = () => {
    onOpenChange(false);
    setSelectedStore("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[747px] gap-5 rounded-[15px] p-0 sm:max-w-[747px]"
        showCloseButton={false}
      >
        <DialogHeader className="flex-row items-center justify-between gap-[214px] px-10 pt-[30px]">
          <DialogTitle className="text-xl font-semibold text-slate-800">
            Add Product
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
          <FormField label="Store" required>
            <SelectField
              placeholder="Aris Candle"
              value={selectedStore}
              onChange={setSelectedStore}
              options={storeOptions}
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
            onClick={handleNext}
            disabled={!selectedStore}
            className="rounded-lg bg-slate-800 px-[15px] py-3 text-lg text-white hover:bg-slate-700 disabled:opacity-50"
          >
            Next
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
