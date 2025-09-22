"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React from "react";

const invoicesList = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: 250.0,
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: 150.0,
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: 350.0,
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: 450.0,
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: 550.0,
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: 200.0,
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: 300.0,
    paymentMethod: "Credit Card",
  },
];

export default function TablePage() {
  const [invoices] = React.useState(invoicesList);
  const [invoicesTotalAmt, setTotal] = React.useState(0);

  React.useEffect(() => {
    // automatically calculate the total based on the data in the state (invoices)
    const total = invoices
      .map((inv) => inv.totalAmount)
      .reduce((prev, cur) => prev + cur);
    setTotal(total);
  }, [invoices]);

  return (
    <div className="flex flex-wrap items-center p-10 gap-5">
      <Table>
        <TableCaption>List of invoices as per June 2025</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="font-medium">Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount ($)</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableCell className="font-medium">{invoice.invoice}</TableCell>
              <TableCell>{invoice.paymentStatus}</TableCell>
              <TableCell>{invoice.paymentMethod}</TableCell>
              <TableCell className="text-right">
                $ {invoice.totalAmount}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>

        <TableFooter>
          <TableRow className="text-medium">
            <TableCell colSpan={3}> Total: </TableCell>
            <TableCell className="text-right"> {invoicesTotalAmt} </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}
