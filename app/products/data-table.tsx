"use client";

import {
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { DataTableProps } from "./columns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import React from "react";
import { ColumnVisibilityToggler } from "./column-visibility";
import { TablePagination } from "./table-pagination";

export function DataTable<TData, TValue>({
  data,
  columns,
}: DataTableProps<TData, TValue>) {
  // state vars
  const [columnFilters, setColumnFilters] =
    React.useState<ColumnFiltersState>();
  const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = React.useState<SortingState>();

  const table = useReactTable<TData, TValue>({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    getPaginationRowModel: getPaginationRowModel(),
    state: { columnFilters, rowSelection, sorting },
  });

  /**
   * @usageNotes
   * Apply filters to all columns except the `select` and `actions` columns.
   * @param filterValue string
   */
  function applyFilterToAllColumns(filterValue: string): void {
    table.getColumn("name")?.setFilterValue(filterValue);
    // table
    //   .getAllColumns()
    //   .filter((column) => column.getIsVisible())
    //   .filter((col) => col.id !== "select" || col.id !== "actions")
    //   .forEach((column) => {
    //     column.setFilterValue(filterValue);
    //   });
  }

  return (
    <div className="grid space-y-4">
      <div className="flex items-center gap-3 justify-between">
        <Input
          placeholder="Search name, cost, stock..."
          onChange={({ currentTarget }) =>
            applyFilterToAllColumns(currentTarget.value)
          }
        />

        <ColumnVisibilityToggler table={table} />
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => {
              return (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id}>
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : ""}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={table.getAllColumns().length}>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center flex-wrap gap-5 justify-between">
        <p className="text-muted-foreground text-sm leading-none">
          {table.getSelectedRowModel().rows.length}
          {" of "}
          {table.getPageCount()} selected.
        </p>

        <TablePagination table={table} />
      </div>
    </div>
  );
}
