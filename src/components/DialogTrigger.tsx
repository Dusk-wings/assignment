"use client";

import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";
import { openDialog, DialogState } from "@/store/slices/dialogSlice";
import React from "react";

interface Props {
  payload: Omit<DialogState, 'isOpen'>;
  children: React.ReactNode;
  asChild?: boolean;
  title?: string;
}

function DialogTrigger({ payload, children, title }: Props) {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <button
      onClick={() => dispatch(openDialog(payload))}
      className="p-1 cursor-pointer hover:bg-chart-1/30 rounded-full"
      title={title}
    >
      {children}
    </button>
  );
}

export default DialogTrigger;
