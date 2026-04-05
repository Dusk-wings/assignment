"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Cancel01FreeIcons, Tick02FreeIcons } from "@hugeicons/core-free-icons";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { closeDialog } from "@/store/slices/dialogSlice";
import ProfielContent from "./ProfielContent";
import TransactionForm from "./TransactionForm";
import DeleteConfirmation from "./DeleteConfirmation";

function Modal() {
  const state = useSelector((state: RootState) => state.dialog);
  const dispatch = useDispatch();

  const isFormType = state.type === "ADD" || state.type === "EDIT";
  const isDeleteType = state.type === "REMOVE";
  const formId = isDeleteType ? "delete-form" : "form";

  return (
    <Dialog
      open={state.isOpen}
      onOpenChange={() => dispatch(closeDialog())}
    >
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{state.title}</DialogTitle>
          <DialogDescription>{state.description}</DialogDescription>
        </DialogHeader>
        <main>
          {state.type === "ACCOUNT" && <ProfielContent />}
          {isFormType && <TransactionForm />}
          {isDeleteType && <DeleteConfirmation />}
        </main>
        <DialogFooter className="gap-2">
          <Button
            onClick={() => dispatch(closeDialog())}
            variant='outline'
          >
            <HugeiconsIcon icon={Cancel01FreeIcons} />
            <span>Close</span>
          </Button>
          {(state.isOperatable && (isFormType || isDeleteType)) && (
            <Button type="submit" form={formId}>
              {<HugeiconsIcon icon={Tick02FreeIcons} />}
              <span>{state.OperatableText || "Operate"}</span>
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default Modal;
