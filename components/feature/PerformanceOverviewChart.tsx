"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Card, CardContent } from "../ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../ui/chart";
import { performanceOverviewData } from "@/lib/data";

const chartConfig = {
  totalTxs: {
    label: "Total Transactions",
    color: "var(--color-violet-200)",
  },
  totalRevenue: {
    label: "Total Revenue",
    color: "var(--color-violet-500)",
  },
} satisfies ChartConfig;

export default function PerformanceOverviewChart() {
  return (
    <Card className="shadow-none border-1">
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[270px] w-full">
          <BarChart
            stackOffset="positive"
            layout="horizontal"
            data={performanceOverviewData}
            className="w-full h-full"
          >
            <Bar
              dataKey="totalTxs"
              className="rounded-lg"
              fill="var(--color-totalTxs)"
            />
            <Bar
              dataKey="totalRevenue"
              className="rounded-lg"
              fill="var(--color-totalRevenue)"
            />
            <ChartTooltip
    

              content={
                <ChartTooltipContent
                className="w-48"
                  labelFormatter={(label) => (
                    <span className="font-medium text-sm">{label}</span>
                  )}
                />
              }
            />
            <CartesianGrid
              vertical={false}
              className="border-2 border-dashed border-slate-300"
            />

            <XAxis
              dataKey="date"
              tickMargin={10}
              tickLine={false}
              tickFormatter={(value: string) => value.slice(0, 3)}
      
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
