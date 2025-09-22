import { columns } from "./columns";
import { getPayments } from "./data";
import { DataTable } from "./data-table";

export default async function PaymentsPage() {
  const payments = await getPayments();

  return (
    <div className="container mx-auto p-3">
      <DataTable data={payments} columns={columns} />
    </div>
  );
}
