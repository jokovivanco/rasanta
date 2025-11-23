import { useRouterState } from "@tanstack/react-router";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { menuItems } from "@/constants/menu-items";
import { UserCircle } from "lucide-react";

const titleOverrides: Record<string, string> = {
  "/dashboard": "Dashboard Overview",
  "/my-store": "My Store",
  "/products": "Products",
  "/inventory": "Inventory",
  "/orders": "Orders",
  "/supports": "Ticket",
};

const SideHeader = () => {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const defaultTitle =
    menuItems.find((item) => item.url === currentPath)?.title ?? "";
  const headerTitle = titleOverrides[currentPath] ?? defaultTitle;

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) sticky top-0 bg-background">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <h1 className="text-base font-medium">{headerTitle}</h1>
      </div>
      <UserCircle className="mr-4" />
    </header>
  );
};

export default SideHeader;
