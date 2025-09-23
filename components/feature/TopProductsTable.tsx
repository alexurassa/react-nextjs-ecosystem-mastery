import { topProductsData } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "../ui/table";
import { Button } from "../ui/button";
import { MoveUpRightIcon } from "lucide-react";
import { Badge } from "../ui/badge";
import Image from "next/image";

export default function TopProductsTable() {
  return (
    <Table>
      <TableBody>
        {topProductsData.map((product) => (
          <TableRow
            key={product.sku}
            className="group hover:shadow-lg"
          >
            <TableCell>
              <Image
                src={product.productImage}
                alt={`Image of product: ${product.name}`}
                className="rounded-lg size-8 mx-auto"
                width={32}
                height={32}
              />
            </TableCell>
            <TableCell>
              <div className="grid gap-1">
                <span className="text-lg font-medium">{product.name}</span>
                <div className="inline-flex items-center flex-nowrap">
                  <span className="text-gray-400">SKU:</span>
                  <span className="text-muted-foreground"> {product.sku} </span>
                </div>
              </div>
            </TableCell>
            <TableCell className="ml-auto">
              <Badge
                variant="secondary"
                className="h-10 rounded-lg text-sm font-light"
              >
                ${product.costPerItem}/item
              </Badge>
            </TableCell>
            <TableCell>
                <div className="inline-flex justify-center items-end gap-1 h-full w-full">

              <span className="text-xl font-semibold leading-none">{product.totalSold}</span>
              <span className="font-light text-sm leading-none"> sold </span>
                </div>
            </TableCell>
            <TableCell>
              <Button
                variant={"outline"}
                size="icon"
                className="h-8 aspect-square rounded-lg group-hover:bg-sky-500 mx-auto group-hover:text-white hover:text-white hover:bg-sky-500"
              >
                <MoveUpRightIcon />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
