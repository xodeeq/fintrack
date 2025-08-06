"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import type { Transaction } from "@/lib/types";

interface TransactionTableProps {
  transactions: Transaction[];
}

export function TransactionTable({ transactions }: TransactionTableProps) {
  const [sortField, setSortField] = useState<keyof Transaction>("date");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const sortedTransactions = [...transactions].sort((a, b) => {
    if (sortField === "date") {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortDirection === "asc" ? dateA - dateB : dateB - dateA;
    }
    if (sortField === "amount") {
      return sortDirection === "asc"
        ? a.amount - b.amount
        : b.amount - a.amount;
    }
    if (sortField === "remark") {
      return sortDirection === "asc"
        ? a.remark.localeCompare(b.remark)
        : b.remark.localeCompare(a.remark);
    }
    return 0;
  });

  const handleSort = (field: keyof Transaction) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Button
                variant="ghost"
                onClick={() => handleSort("date")}
                className="h-auto p-0 font-medium"
              >
                Date
                <ChevronDown className="ml-1 h-3 w-3" />
              </Button>
            </TableHead>
            <TableHead>
              <Button
                variant="ghost"
                onClick={() => handleSort("remark")}
                className="h-auto p-0 font-medium"
              >
                Remark
                <ChevronDown className="ml-1 h-3 w-3" />
              </Button>
            </TableHead>
            <TableHead>
              <Button
                variant="ghost"
                onClick={() => handleSort("amount")}
                className="h-auto p-0 font-medium"
              >
                Amount
                <ChevronDown className="ml-1 h-3 w-3" />
              </Button>
            </TableHead>
            <TableHead>Currency</TableHead>
            <TableHead>Type</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedTransactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell className="font-medium">
                {new Date(transaction.date).toLocaleDateString()}
              </TableCell>
              <TableCell>{transaction.remark}</TableCell>
              <TableCell className="font-medium">
                {transaction.type === "Credit" ? "" : "-"}$
                {Math.abs(transaction.amount).toLocaleString()}
              </TableCell>
              <TableCell>{transaction.currency}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    transaction.type === "Credit" ? "default" : "destructive"
                  }
                  className={
                    transaction.type === "Credit"
                      ? "bg-green-100 text-green-800 hover:bg-green-200"
                      : "bg-red-100 text-red-800 hover:bg-red-200"
                  }
                >
                  <div
                    className={`w-2 h-2 rounded-full mr-2 ${
                      transaction.type === "Credit"
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  />
                  {transaction.type}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
