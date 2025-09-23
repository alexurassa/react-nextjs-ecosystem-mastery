import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Separator } from "../ui/separator";
import React from "react";
import { cn } from "@/lib/utils";

export type OverviewCardData = {
  label: string;
  value: string;
};

export default function OverviewCard({
  icon,
  title,
  dataItems,
  className,
}: {
  icon: LucideIcon;
  title: string;
  dataItems: OverviewCardData[];
  className: string;
}) {
  return (
    <Card
      className={cn(
        "max-w-sm min-w-[250px] rounded-lg border shadow-none hover:border-none hover:drop-shadow-xl transition-all group",
        className
      )}
    >
      <CardContent className="grid space-y-3">
        <div className="flex items-center space-between gap-3">
          <div className="p-2 rounded-full outline-ring group-hover:bg-blue-500 group-hover:drop-shadow-lg group-hover:drop-shadow-blue-100 group-hover:text-white">
            {icon}
          </div>
          <span className="text-lg font-semibold">{title}</span>
        </div>

        <Separator />

        <div className="flex justify-around gap-3">
          {dataItems.map((item, indx) => {
            return (
              <div key={indx} className="grid gap-y-2">
                <div className="font-bold text-xl"> {item.value} </div>
                <div className="font-medium text-muted-foreground text-xs">
                  {" "}
                  {item.label}{" "}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
