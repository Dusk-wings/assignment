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

interface Props {
  title: string;
  description: string;
  children: React.ReactNode;
  isOperatable: boolean;
  operatableText?: string;
  opertableIcon?: React.ReactNode;
}

function Modal({
  title,
  description,
  children,
  isOperatable,
  operatableText,
  opertableIcon,
}: Props) {
  return (
    <Dialog>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <main>{children}</main>
        <DialogFooter>
          <Button>
            <HugeiconsIcon icon={Cancel01FreeIcons} />
            <span>Close</span>
          </Button>
          {isOperatable && (
            <Button>
              {opertableIcon || <HugeiconsIcon icon={Tick02FreeIcons} />}
              <span>{operatableText || "Operate"}</span>
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default Modal;
