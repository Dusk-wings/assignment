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
import { setRole } from "@/store/slices/roleSlice";
import { Label } from "./ui/label";

function ProfielContent() {
  const role = useSelector((state: RootState) => state.role.role);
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
    </div>
  );
}

export default ProfielContent;
