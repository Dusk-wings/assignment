"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTransaction, updateTransaction, Transaction } from "@/store/slices/transactionSlice";
import { closeDialog } from "@/store/slices/dialogSlice";
import { RootState } from "@/store";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { format, parseISO } from "date-fns";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar01FreeIcons,
  Calendar02FreeIcons,
} from "@hugeicons/core-free-icons";
import { categories as defaultCategories } from "@/lib/data/userData";
import { cn } from "@/lib/utils";

function TransactionForm() {
  const dispatch = useDispatch();
  const { type: dialogType, metadata } = useSelector((state: RootState) => state.dialog);
  const isEdit = dialogType === "EDIT";

  // Initialize state directly from metadata if in EDIT mode to ensure correct initial rendering
  const [title, setTitle] = useState(isEdit && metadata ? metadata.title : "");
  const [amount, setAmount] = useState(isEdit && metadata ? metadata.amount.toString() : "");
  
  const initialCategoryIsNew = isEdit && metadata ? !defaultCategories.includes(metadata.category) : false;
  const [category, setCategory] = useState(isEdit && metadata && !initialCategoryIsNew ? metadata.category : "");
  const [isNewCategory, setIsNewCategory] = useState(initialCategoryIsNew);
  const [newCategoryName, setNewCategoryName] = useState(isEdit && metadata && initialCategoryIsNew ? metadata.category : "");
  
  const [type, setType] = useState<"income" | "expense">(isEdit && metadata ? metadata.type : "expense");
  const [date, setDate] = useState<Date>(isEdit && metadata ? parseISO(metadata.date) : new Date());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount || (!category && !newCategoryName)) return;

    const finalCategory = isNewCategory ? newCategoryName : category;
    
    const transactionData: Transaction = {
      id: isEdit ? metadata.id : Date.now(),
      title,
      amount: parseFloat(amount),
      type,
      category: finalCategory,
      date: format(date, "yyyy-MM-dd"),
    };

    if (isEdit) {
      dispatch(updateTransaction({ transaction: transactionData }));
    } else {
      dispatch(addTransaction({ transaction: transactionData }));
    }
    dispatch(closeDialog());
  };

  return (
    <form id="form" onSubmit={handleSubmit} className="flex flex-col gap-5 py-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          placeholder="e.g. Monthly Rent"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="category">Category</Label>
        <div className="flex flex-col gap-1">
          <Select
            value={isNewCategory ? "NEW" : category}
            onValueChange={(value) => {
              if (value === "NEW") {
                setIsNewCategory(true);
                setCategory("");
              } else {
                setIsNewCategory(false);
                setCategory(value);
              }
            }}
            required={!isNewCategory}
          >
            <SelectTrigger id="category" className="w-full">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {defaultCategories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
              <SelectItem value="NEW" className="text-primary font-semibold">
                + Add New Category
              </SelectItem>
            </SelectContent>
          </Select>
          {isNewCategory && (
            <Input
              placeholder="Enter new category name"
              className="mt-2"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              required
            />
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="amount">Amount</Label>
        <Input
          id="amount"
          type="number"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          min="0"
          step="0.01"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label>Transaction Type</Label>
        <RadioGroup
          value={type}
          onValueChange={(value) => setType(value as "income" | "expense")}
          className="flex gap-4"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="expense" id="expense" />
            <Label htmlFor="expense" className="cursor-pointer">Expense</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="income" id="income" />
            <Label htmlFor="income" className="cursor-pointer">Income</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="flex flex-col gap-2">
        <Label>Date</Label>
        <div className="flex flex-col gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <HugeiconsIcon icon={Calendar01FreeIcons} className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(d) => d && setDate(d)}
              />
            </PopoverContent>
          </Popover>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setDate(new Date())}
            title="Today"
          >
            <HugeiconsIcon icon={Calendar02FreeIcons} />
            <span className="ml-2">Today</span>
          </Button>
        </div>
      </div>
    </form>
  );
}

export default TransactionForm;
