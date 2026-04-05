import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectContent,
  SelectItem,
} from "./ui/select";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setRole, setCurrency } from "@/store/slices/roleSlice";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { Pen01FreeIcons } from "@hugeicons/core-free-icons";

const currencyOptions = [
  { value: 'INR', label: 'Indian Rupee' },
  { value: 'USD', label: 'US Dollar' },
  { value: 'EUR', label: 'Euro' },
  { value: 'GBP', label: 'British Pound' },
  { value: 'JPY', label: 'Japanese Yen' },
  { value: 'CNY', label: 'Chinese Yuan' },
  { value: 'AUD', label: 'Australian Dollar' },
  { value: 'CAD', label: 'Canadian Dollar' },
];

function ProfielContent() {
  const role = useSelector((state: RootState) => state.role.role);
  const currency = useSelector((state: RootState) => state.role.currency);
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 bg-accent p-4 rounded-lg font-sans">
        <Avatar size="lg">
          <AvatarImage
            src="https://writersinkyoto.b-cdn.net/wp-content/uploads/avatars/avatar-17-nc.jpg"
            alt="user profile"
          />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
        <div className="flex gap-1 flex-col">
          <h3 className="font-heading font-semibold">Jhon Doe</h3>
          <p className="text-muted-foreground text-xs">jhon.doe@email.com</p>
        </div>
        <Button className="ml-auto">
          <HugeiconsIcon icon={Pen01FreeIcons} />
        </Button>
      </div>
      <div className="flex flex-col gap-2">
        <Label id="role">Role</Label>
        <Select
          defaultValue={role}
          onValueChange={(value) =>
            dispatch(setRole({ role: value }))
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup id="role">
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="viewer">Viewer</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="currency">Currency</Label>
        <Select defaultValue={currency} onValueChange={(value) => dispatch(setCurrency({ currency: value }))}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select Currency" />
          </SelectTrigger>
          <SelectContent>
            {currencyOptions.map((currency) => (
              <SelectItem key={currency.value} value={currency.value}>
                {currency.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export default ProfielContent;
