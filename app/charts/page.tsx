"use client";

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";
import { MonitorIcon, TabletSmartphoneIcon } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#2563eb",
    icon: MonitorIcon,
  },
  mobile: {
    label: "Mobile",
    color: "pink",
    icon: TabletSmartphoneIcon,
  },
} satisfies ChartConfig;

export default function ChartsPage() {
  const labelColorClass = cn(
    "bg-linear-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent font-semibold text-sm"
  );
  return (
    <div className="grid place-content-center h-screen w-full">
      <ChartContainer config={chartConfig} className="min-h-[400px] w-full">
        <BarChart accessibilityLayer data={chartData}>
          <ChartTooltip
            content={
              <ChartTooltipContent
                labelFormatter={(value) => (
                  <div className={labelColorClass}>{value}</div>
                )}
              />
            }
          />
          <ChartLegend content={<ChartLegendContent />} />
          <CartesianGrid vertical={false} />
          <Bar dataKey="desktop" radius={4} fill="var(--color-desktop)" />
          <Bar dataKey="mobile" radius={4} fill="var(--color-pink-500)" />
          <XAxis
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            dataKey={"month"}
            tickFormatter={(value: string) => value.slice(0, 3)}
          />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
