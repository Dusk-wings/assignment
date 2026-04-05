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

function Modal() {
  const state = useSelector((state: RootState) => state.dialog);
  const dispatch = useDispatch();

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
          {state.type === "ADD" && <TransactionForm />}
        </main>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            onClick={() => dispatch(closeDialog())}
            variant='outline'
          >
            <HugeiconsIcon icon={Cancel01FreeIcons} />
            <span>Close</span>
          </Button>
          {state.isOperatable && (
            <Button type="submit" form="form">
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
