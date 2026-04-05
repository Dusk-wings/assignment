"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTransaction } from "@/store/slices/transactionSlice";
import { closeDialog } from "@/store/slices/dialogSlice";
import { RootState } from "@/store";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert01FreeIcons } from "@hugeicons/core-free-icons";

function DeleteConfirmation() {
  const dispatch = useDispatch();
  const { metadata } = useSelector((state: RootState) => state.dialog);
  const [confirmationTitle, setConfirmationTitle] = useState("");

  if (!metadata) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (confirmationTitle === metadata.title) {
      dispatch(deleteTransaction({ id: metadata.id }));
      dispatch(closeDialog());
    }
  };

  const isConfirmed = confirmationTitle === metadata.title;

  return (
    <div className="flex flex-col gap-6 py-4">
      <Alert variant="destructive">
        <HugeiconsIcon icon={Alert01FreeIcons} data-slot="icon" />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription className="text-xs">
          This action cannot be undone. This will permanently delete the transaction:
          <strong className="ml-1">"{metadata.title}"</strong>
        </AlertDescription>
      </Alert>

      <form id="delete-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="confirm-title" className="text-sm">
            To confirm, type <span className="font-bold underline">{metadata.title}</span> in the box below
          </Label>
          <Input
            id="confirm-title"
            placeholder="Type transaction title here"
            value={confirmationTitle}
            onChange={(e) => setConfirmationTitle(e.target.value)}
            className={!isConfirmed && confirmationTitle.length > 0 ? "border-destructive focus-visible:ring-destructive" : ""}
          />
        </div>

        {/* Hidden submit button to allow Enter key to submit if confirmed */}
        <button type="submit" disabled={!isConfirmed} className="hidden" />
      </form>
    </div>
  );
}

export default DeleteConfirmation;
