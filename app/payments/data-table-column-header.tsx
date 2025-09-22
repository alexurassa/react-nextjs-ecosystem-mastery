"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Column } from "@tanstack/react-table";
import { ArrowDownAZ, ArrowUpZA, EyeOff } from "lucide-react";

export interface DataTableColumnHeaderProps<TData, TValue>
  extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData, TValue>;
  title: string;
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <div className={cn(className)}>{title}</div>;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="ghost" className="m-0">
          {title}
          {column.getIsSorted() === "asc" ? <ArrowDownAZ /> : <ArrowUpZA />}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuCheckboxItem
          checked={column.getIsSorted() === "asc"}
          onClick={() => column.toggleSorting(false)}
          aria-label="toggle ascending"
        >
          <ArrowDownAZ />
          ASC
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={column.getIsSorted() === "desc"}
          onClick={() => column.toggleSorting(true)}
          aria-label="toggle descending"
        >
          <ArrowUpZA />
          DESC
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset onClick={() => column.toggleVisibility(false)}>
          <EyeOff />
          Hide
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
