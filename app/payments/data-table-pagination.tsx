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

export default function DataTablePagination<TData>({
  table,
}: {
  table: Table<TData>;
}) {
  return (
    <div className="flex gap-5 lg:gap-10 items-center flex-wrap lg:flex-nowrap">
      {/* rows per pg */}
      <Select
        value={`${table.getState().pagination.pageSize}`}
        onValueChange={(value) => table.setPageSize(value)}
      >
        <SelectTrigger className="w-[70px]">
          <SelectValue placeholder={`${table.getState().pagination.pageSize}`} />
        </SelectTrigger>

        <SelectContent side="top">
          {[5, 10, 20, 30, 40, 50].map((pageSize) => {
            return (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>

      {/* pagination btns */}
      <div className="flex flex-1 gap-3">
        <Button
          size="icon"
          variant="outline"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.setPageIndex(0)}
        >
          <ArrowBigLeftDash />
          <span className="sr-only">Go the first page</span>
        </Button>
        <Button
          variant="outline"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
        >
          <ArrowBigLeft />
          Previous
          <span className="sr-only">Previous page</span>
        </Button>
        <Button
          variant="outline"
          disabled={!table.getCanNextPage()}
          onClick={() => table.nextPage()}
        >
          Next
          <ArrowBigRight />
          <span className="sr-only">Next page</span>
        </Button>
        <Button
          size="icon"
          variant="outline"
          disabled={!table.getCanNextPage()}
          onClick={() => table.setPageIndex(table.getRowCount() - 1)}
        >
          <ArrowBigRightDash />
          <span className="sr-only">Go the last page</span>
        </Button>
      </div>
    </div>
  );
}
