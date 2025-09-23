import { productColumns } from "./columns";
import { productsData } from "./data";
import { DataTable } from "./data-table";

export default function ProductsPage() {
  return (
    <div className="container mx-auto my-5">
      <DataTable data={productsData} columns={productColumns} />
    </div>
  );
}
