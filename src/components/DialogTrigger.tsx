"use client";
import { DialogContext, OpenFor } from "@/context/dialog/DialogContext";
import React, { useContext } from "react";

interface Props {
  payload: OpenFor;
  children: React.ReactNode;
  asChild?: boolean;
  title?: string;
}

function DialogTrigger({ payload, children, title }: Props) {
  const { dispatch } = useContext(DialogContext);

  return (
    <button
      onClick={() => dispatch({ type: "OPEN", payload })}
      className="p-1 cursor-pointer hover:bg-chart-1/30 rounded-full"
      title={title}
    >
      {children}
    </button>
  );
}

export default DialogTrigger;
