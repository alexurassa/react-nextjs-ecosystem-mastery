"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Product } from "./data";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ArrowBigDown, ArrowBigUp, MoreVerticalIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type DataTableProps<TData, TValue> = {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
};

/*
    Features to add:
    - Sorting for 
        - name
        - totalStock
        - costPerItem
    - Row selection
*/
export const productColumns: ColumnDef<Product>[] = [
  {
    accessorKey: "select",
    header: ({ table }) => {
      return (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(val) => table.toggleAllRowsSelected(val)}
          aria-label="toggle select all"
        />
      );
    },
    cell: ({ row }) => {
      return (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(val) => row.toggleSelected(val)}
          aria-label="toggle row selection"
        />
      );
    },
    enableHiding: false,
    enableSorting: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <SortableColumnHeader title="Name" column={column} />
    ),
  },
  {
    accessorKey: "totalStock",
    header: ({ column }) => (
      <SortableColumnHeader
        title="Total Stock"
        column={column}
        className="text-right"
      />
    ),
  },
  {
    accessorKey: "costPerItem",
    header: ({ column }) => (
      <SortableColumnHeader
        title="Cost/item"
        column={column}
        className="text-right"
      />
    ),
    cell: ({ row }) => {
      const value = parseFloat(row.original.totalStock);
      const formattedValue = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(value);

      return <span className="text-right"> {formattedValue} </span>;
    },
  },
  {
    accessorKey: "actions",
    cell: ({ row }) => {
      const product = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" variant="ghost" aria-label="toggle row actions">
              <MoreVerticalIcon fill="var(--color-gray-400)" />
              <span className="sr-only">toggle row actions</span>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent>
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <Link href={`/products/${product.id}`}>
              <DropdownMenuItem>Product details</DropdownMenuItem>
            </Link>
            <DropdownMenuItem>Product Analytics</DropdownMenuItem>
            <DropdownMenuSeparator />
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableSorting: false,
  },
];

export function SortableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: {
  title: string;
  column: ColumnDef<TData, TValue>;
  className?: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          aria-label="open column menu"
          className={cn(className)}
        >
          {title}:{" "}
          {column.getIsSorted() === "asc" ? <ArrowBigDown /> : <ArrowBigUp />}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuCheckboxItem
          checked={column.getIsSorted() === "asc"}
          onCheckedChange={() =>
            column.toggleSorting(column.getIsSorted() === "asc")
          }
        >
          ASC
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={column.getIsSorted() === "desc"}
          onCheckedChange={() =>
            column.toggleSorting(column.getIsSorted() === "desc")
          }
        >
          DESC
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset onClick={() => column.toggleVisibility(false)}>
          Hide
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
