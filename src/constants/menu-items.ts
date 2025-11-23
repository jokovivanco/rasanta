import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Store,
  TicketSlash,
  Warehouse,
} from "lucide-react";

export const menuItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Store",
    url: "/my-store",
    icon: Store,
  },
  {
    title: "Product",
    url: "/products",
    icon: Package,
  },
  {
    title: "Inventory",
    url: "/inventory",
    icon: Warehouse,
  },
  {
    title: "Orders",
    url: "/orders",
    icon: ShoppingCart,
  },
  {
    title: "Supports",
    url: "/supports",
    icon: TicketSlash,
  },
];

export type MenuItem = (typeof menuItems)[number];
