"use client";

import React, { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01FreeIcons,
  Delete02FreeIcons,
  Edit02FreeIcons,
  MoreVerticalFreeIcons,
  Sorting05FreeIcons,
  FilterFreeIcons,
} from "@hugeicons/core-free-icons";
import { deleteTransaction, Transaction } from "@/store/slices/transactionSlice";
import { convertCurrency } from "@/lib/convertCurrency";
import DialogTrigger from "./DialogTrigger";

function TransactionTable() {
  const transactions = useSelector((state: RootState) => state.transaction.transactions);
  const role = useSelector((state: RootState) => state.role.role);
  const currency = useSelector((state: RootState) => state.role.currency);
  const dispatch = useDispatch<AppDispatch>();

  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Transaction;
    direction: "asc" | "desc";
  } | null>(null);

  const isAdmin = role === "admin";

  const handleSort = (key: keyof Transaction) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...transactions];

    if (searchQuery) {
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortConfig) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue < bValue) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [transactions, searchQuery, sortConfig]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex justify-between items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <HugeiconsIcon
            icon={FilterFreeIcons}
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Filter by title or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        {isAdmin && (
          <DialogTrigger
            payload={{
              type: "ADD",
              title: "Add Transaction",
              description: "Create a new transaction record.",
              isOperatable: true,
              OperatableText: "Add Transaction",
            }}
          >
             <div className="bg-primary text-primary-foreground px-4 py-2 rounded-md flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90">
                <HugeiconsIcon icon={Add01FreeIcons} size={20} />
                <span>Add Record</span>
              </div>
          </DialogTrigger>
        )}
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="cursor-pointer" onClick={() => handleSort("title")}>
                <div className="flex items-center gap-2">
                  Title
                  <HugeiconsIcon icon={Sorting05FreeIcons} size={14} />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("category")}>
                <div className="flex items-center gap-2">
                  Category
                  <HugeiconsIcon icon={Sorting05FreeIcons} size={14} />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("amount")}>
                <div className="flex items-center gap-2">
                  Amount
                  <HugeiconsIcon icon={Sorting05FreeIcons} size={14} />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer text-right" onClick={() => handleSort("date")}>
                <div className="flex items-center justify-end gap-2">
                  Date
                  <HugeiconsIcon icon={Sorting05FreeIcons} size={14} />
                </div>
              </TableHead>
              {isAdmin && <TableHead className="w-[70px]"></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedTransactions.length > 0 ? (
              filteredAndSortedTransactions.map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="font-medium">{t.title}</TableCell>
                  <TableCell>
                    <span className="px-2 py-1 bg-accent rounded-full text-xs">
                      {t.category}
                    </span>
                  </TableCell>
                  <TableCell className={t.type === "income" ? "text-green-600" : "text-red-600"}>
                    {t.type === "income" ? "+" : "-"} {convertCurrency(t.amount, currency)}
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground whitespace-nowrap">
                    {t.date}
                  </TableCell>
                  {isAdmin && (
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm">
                            <HugeiconsIcon icon={MoreVerticalFreeIcons} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="cursor-pointer">
                            <DialogTrigger
                                payload={{
                                    type: "EDIT",
                                    title: "Edit Transaction",
                                    description: "Modify the transaction details.",
                                    isOperatable: true,
                                    OperatableText: "Save Changes",
                                }}
                                title="Edit"
                            >
                                <div className="flex items-center gap-2">
                                    <HugeiconsIcon icon={Edit02FreeIcons} size={16} />
                                    <span>Edit</span>
                                </div>
                            </DialogTrigger>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive cursor-pointer"
                            onClick={() => dispatch(deleteTransaction({ id: t.id }))}
                          >
                            <HugeiconsIcon icon={Delete02FreeIcons} size={16} />
                            <span>Delete</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={isAdmin ? 5 : 4} className="h-24 text-center">
                  No transactions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default TransactionTable;
