import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table } from "@tanstack/react-table";
import {
  ArrowBigLeft,
  ArrowBigLeftDash,
  ArrowBigRight,
  ArrowBigRightDash,
} from "lucide-react";

export function TablePagination<TData, TValue>({
  table,
}: {
  table: Table<TData, TValue>;
}) {
  return (
    <div className="flex items-center gap-4 flex-nowrap">
      <Select
        defaultValue={table.getState().pageSize}
        onValueChange={(value) => table.setPageSize(value)}
      >
        <SelectTrigger className="w-[70px]">
          <SelectValue
            placeholder={table.getState().pagination.pageSize}
          />
        </SelectTrigger>
        <SelectContent>
          {[1, 2, 3, 4, 5].map((pageSize) => (
            <SelectItem key={pageSize} value={pageSize}> {pageSize} </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex gap-2 items-center">
        <Button
          variant="outline"
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
        >
          <ArrowBigLeftDash />
          <div className="sr-only">Move to the first page</div>
        </Button>
        <Button
          variant="outline"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ArrowBigLeft />
          Previous
          <div className="sr-only">Move to the previous page</div>
        </Button>
        <Button
          variant="outline"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
            Next
          <ArrowBigRight />
          <div className="sr-only">Move to the next page</div>
        </Button>
        <Button
          variant="outline"
          onClick={() => table.setPageIndex(table.getRowCount() - 1)}
          disabled={!table.getCanNextPage()}
        >
          <ArrowBigRightDash />
          <div className="sr-only">Move to the last page</div>
        </Button>
      </div>
    </div>
  );
}
