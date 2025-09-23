import Image from "next/image";
import { Card, CardContent } from "../ui/card";
import { cn } from "@/lib/utils";

export default function SaleStatsCardByCountry({
  countryName,
  flagImageUrl,
  saleData,
}: {
  countryName: string;
  flagImageUrl: string;
  saleData: string;
}) {
  return (
    <Card
      className={cn(
        "shadow-none border rounded-lg min-w-40",
        "flex-1",
        "group",
        "hover:drop-shadow-xl"
      )}
    >
      <CardContent className="grid space-y-1">
        <Image
          src={flagImageUrl}
          alt="Flag of Tanzania, United Republic of"
          width={40}
          height={40}
          className="size-10 rounded-sm group-hover:drop-shadow-lg"
        />
        <span className="text-semibold text-lg"> {countryName} </span>
        <div className="inline-flex items-baseline gap-1">
          <span className="text-xl font-bold"> {saleData} </span>
          <p className="leading-none text-light text-xs">products</p>
        </div>
      </CardContent>
    </Card>
  );
}
