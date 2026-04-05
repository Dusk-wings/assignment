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
  ArrowLeft01FreeIcons,
  ArrowRight01FreeIcons,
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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;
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
    // console.log(key)
    setSortConfig({ key, direction });
  };

  const filteredAndSortedTransactions = useMemo<Transaction[]>(() => {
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

  const { paginatedTransactions, totalPages } = useMemo(() => {
    const pages = Math.ceil(filteredAndSortedTransactions.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return {
      paginatedTransactions: filteredAndSortedTransactions.slice(start, end) as Transaction[],
      totalPages: pages,
    };
  }, [filteredAndSortedTransactions, currentPage]);

  // Reset to first page when search/sort changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, sortConfig]);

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
            asChild
            payload={{
              type: "ADD",
              title: "Add Transaction",
              description: "Create a new transaction record.",
              isOperatable: true,
              OperatableText: "Add Transaction",
            }}
            offStyling={true}
          >
            <Button className="cursor-pointer">
              <HugeiconsIcon icon={Add01FreeIcons} size={20} />
              <span>Add Record</span>
            </Button>
          </DialogTrigger>
        )}
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader className="bg-accent rounded-lg">
            <TableRow className="rounded-lg">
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
            {paginatedTransactions.length > 0 ? (
              paginatedTransactions.map((t) => (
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
                        <DropdownMenuContent align="end" className="rounded-lg">
                          <DropdownMenuItem className="cursor-pointer p-0 first:rounded-t-lg rounded-none" asChild>
                            <DialogTrigger
                              asChild
                              payload={{
                                type: "EDIT",
                                title: "Edit Transaction",
                                description: "Modify the transaction details.",
                                isOperatable: true,
                                OperatableText: "Save Changes",
                                metadata: t,
                              }}
                              title="Edit"
                              offStyling={true}
                              className="w-full "
                            >
                              <Button className="w-full flex justify-start rounded-none rounded-t-lg cursor-pointer p-1" variant='ghost'>
                                <HugeiconsIcon icon={Edit02FreeIcons} size={16} />
                                <span>Edit</span>
                              </Button>
                            </DialogTrigger>
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive focus:text-destructive cursor-pointer last:rounded-b-lg rounded-none p-0" asChild>
                            <DialogTrigger
                              asChild
                              payload={{
                                type: "REMOVE",
                                title: "Delete Transaction",
                                description: "Confirm the deletion of this transaction record.",
                                isOperatable: true,
                                OperatableText: "Delete",
                                metadata: t,
                              }}
                              title="Delete"
                              offStyling={true}
                              className="w-full "
                            >
                              <Button className="w-full flex justify-start rounded-none rounded-b-lg cursor-pointer hover:bg-destructive hover:text-white" variant='ghost'>
                                <HugeiconsIcon icon={Delete02FreeIcons} size={16} />
                                <span>Delete</span>
                              </Button>
                            </DialogTrigger>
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

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2 py-4 ">
          <p className="text-sm text-muted-foreground whitespace-nowrap">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="rounded-sm"
            >
              <HugeiconsIcon icon={ArrowLeft01FreeIcons} size={18} />
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="icon-sm"
                  className="w-8 h-8 rounded-sm"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="rounded-sm"
            >
              <HugeiconsIcon icon={ArrowRight01FreeIcons} size={18} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionTable;
