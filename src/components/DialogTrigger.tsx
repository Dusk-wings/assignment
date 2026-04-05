"use client";

import { useDispatch } from "react-redux";
import { openDialog, DialogState } from "@/store/slices/dialogSlice";
import React from "react";
import { AppDispatch } from "@/store";
import { Slot } from "radix-ui";

interface Props {
  payload: Omit<DialogState, 'isOpen'>;
  children: React.ReactNode;
  asChild?: boolean;
  title?: string;
  offStyling?: boolean;
  className?: string;
}

function DialogTrigger({ payload, children, title, offStyling, className, asChild }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const Comp = (asChild ? Slot.Root : "button") as any;

  return (
    <Comp
      onClick={() => dispatch(openDialog(payload))}
      className={`${!asChild && !offStyling ? "p-1 cursor-pointer hover:bg-chart-1/30 rounded-full" : ""} ${className || ""}`}
      {...(!asChild ? { title } : {})}
    >
      {children}
    </Comp>
  );
}

export default DialogTrigger;
