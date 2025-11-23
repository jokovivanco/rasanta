import { createFileRoute } from "@tanstack/react-router";
import {
  CircleCheckBig,
  Package,
  ShoppingCart,
  Store,
  Truck,
} from "lucide-react";

import { cn } from "@/lib/utils";

const metricCards = [
  {
    title: "Total Products",
    value: "1,234",
    subLabel: "Active SKU",
    icon: Package,
    accent: "bg-sky-100 text-sky-600 ring-sky-200",
  },
  {
    title: "Orders Today",
    value: "87",
    subLabel: "+12% from yesterday",
    icon: ShoppingCart,
    accent: "bg-amber-100 text-amber-600 ring-amber-200",
  },
  {
    title: "Ready to Ship",
    value: "45",
    subLabel: "Awaiting fulfillment",
    icon: Truck,
    accent: "bg-emerald-100 text-emerald-600 ring-emerald-200",
  },
  {
    title: "Complete Orders",
    value: "4,210",
    subLabel: "+12% from last month",
    icon: CircleCheckBig,
    accent: "bg-blue-100 text-blue-600 ring-blue-200",
  },
];

const recentOrders = [
  {
    id: "#1025",
    customer: "Hans Alfred",
    items: 3,
    store: "Aris Candle",
    total: "€450.00",
    status: "need-processing",
  },
  {
    id: "#1024",
    customer: "Markus Salim",
    items: 5,
    store: "Urban Shelf",
    total: "€690.00",
    status: "processing",
  },
  {
    id: "#1023",
    customer: "Dewi Octavia",
    items: 2,
    store: "Oasis Living",
    total: "€210.00",
    status: "complete",
  },
  {
    id: "#1022",
    customer: "Yosef Geralt",
    items: 4,
    store: "Kin Home",
    total: "€520.00",
    status: "complete",
  },
  {
    id: "#1021",
    customer: "Nadia Hasan",
    items: 6,
    store: "Glow Parfums",
    total: "€790.00",
    status: "processing",
  },
];

const statusStyles: Record<
  (typeof recentOrders)[number]["status"],
  { label: string; className: string }
> = {
  "need-processing": {
    label: "Need to Process",
    className:
      "bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-200",
  },
  processing: {
    label: "Processing",
    className:
      "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200",
  },
  complete: {
    label: "Complete",
    className:
      "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
  },
};

const earningsChart = {
  months: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
  income: [5500, 6200, 4800, 7200, 7900, 6800, 6400, 7200, 7600, 8100, 8700, 9200],
  outcome: [3200, 3600, 3100, 4000, 3800, 3500, 3300, 3600, 3900, 4200, 4100, 3900],
};

const earningHighlights = [
  {
    title: "Income",
    description: "Full earning",
    value: "€24,500",
    accent: "bg-emerald-100 text-emerald-600 ring-emerald-200",
  },
  {
    title: "Outcome",
    description: "Spending on products",
    value: "€12,430",
    accent: "bg-red-100 text-red-600 ring-red-200",
  },
  {
    title: "Net Worth",
    description: "Clean clearing",
    value: "€12,070",
    accent: "bg-sky-100 text-sky-600 ring-sky-200",
  },
];

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-border bg-card/50 p-6 shadow-sm">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-medium text-foreground">
              Monitor your warehouse operation and Shopify sync status
            </p>
            <p className="text-sm text-muted-foreground">
              Stay on top of product inventory, fulfillment queues, and recent income signals.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <span className="size-2 rounded-full bg-emerald-500" />
              Synced
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="size-2 rounded-full bg-amber-500" />
              Pending
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((card) => (
          <article
            key={card.title}
            className="rounded-2xl border border-border p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{card.title}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                  {card.value}
                </p>
              </div>
              <div
                className={cn(
                  "flex size-12 items-center justify-center rounded-2xl ring-1 ring-inset",
                  card.accent,
                )}
              >
                <card.icon className="size-5" />
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{card.subLabel}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <article className="rounded-2xl border border-border p-6 shadow-sm xl:col-span-2">
          <header className="space-y-1">
            <h3 className="text-lg font-semibold text-foreground">Recent Orders</h3>
            <p className="text-sm text-muted-foreground">
              Latest orders from Shopify & internal
            </p>
          </header>
          <div className="mt-6 divide-y divide-border">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="font-medium text-foreground">{order.id}</span>
                    <span className="text-muted-foreground">{order.customer}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Package className="size-4" />
                      {order.items} items
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Store className="size-4" />
                      {order.store}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4 md:justify-end">
                  <p className="text-base font-semibold text-foreground">
                    {order.total}
                  </p>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-medium",
                      statusStyles[order.status].className,
                    )}
                  >
                    {statusStyles[order.status].label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <div className="space-y-4">
          <article className="rounded-2xl border border-border p-6 shadow-sm">
            <header className="space-y-1">
              <h3 className="text-lg font-semibold text-foreground">Earning Graph</h3>
              <p className="text-sm text-muted-foreground">
                Latest performance trend over the last 12 months
              </p>
            </header>
            <Chart />
          </article>

          <article className="rounded-2xl border border-border p-6 shadow-sm">
            <header className="space-y-1">
              <h3 className="text-lg font-semibold text-foreground">Earning</h3>
              <p className="text-sm text-muted-foreground">
                Snapshot of revenue, spending, and cleared balance
              </p>
            </header>
            <div className="mt-4 space-y-4">
              {earningHighlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-border/80 p-4"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "flex items-center gap-2 rounded-2xl px-3 py-1 text-sm font-semibold",
                      item.accent,
                    )}
                  >
                    <span>{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

function Chart() {
  const { months, income, outcome } = earningsChart;
  const maxValue = Math.max(...income, ...outcome) * 1.1;

  const buildPath = (values: number[]) =>
    values
      .map((value, index) => {
        const x = (index / (values.length - 1)) * 100;
        const y = 100 - (value / maxValue) * 90 - 5;
        return `${index === 0 ? "M" : "L"}${x},${y}`;
      })
      .join(" ");

  return (
    <div className="mt-6">
      <div className="relative">
        <svg viewBox="0 0 100 100" className="h-48 w-full text-border">
          {[20, 40, 60, 80].map((value) => (
            <line
              key={value}
              x1={0}
              x2={100}
              y1={value}
              y2={value}
              stroke="currentColor"
              strokeWidth={0.4}
              strokeDasharray="1.5 3"
              opacity={0.6}
            />
          ))}
          <path
            d={buildPath(outcome)}
            stroke="#E76E50"
            strokeWidth={1.5}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={buildPath(income)}
            stroke="#2A9D90"
            strokeWidth={1.5}
            fill="none"
            strokeLinecap="round"
          />
        </svg>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          {months.map((month) => (
            <span key={month} className="w-8 text-center">
              {month}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
        <LegendItem color="bg-teal-500" label="Income" />
        <LegendItem color="bg-red-500" label="Outcome" />
      </div>
    </div>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={cn("size-3 rounded-full", color)} />
      {label}
    </span>
  );
}
