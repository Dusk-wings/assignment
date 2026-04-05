import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { SidebarTrigger } from "./ui/sidebar";
import DialogTrigger from "./DialogTrigger";
import ProfileDescriptionBadge from "./ProfileDescriptionBadge";

function NavBar() {
  return (
    <nav className="flex justify-between items-center w-full p-2 bg-accent">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <h1 className="font-heading">Welcome Jhon</h1>
        <ProfileDescriptionBadge />
      </div>
      <div>
        <DialogTrigger
          payload={{
            type: "ACCOUNT",
            title: "Profile",
            description: "Manage your profile settings",
            isOperatable: false,
          }}
          title="Profile"
        >
          <Avatar size="lg">
            <AvatarImage
              src="https://writersinkyoto.b-cdn.net/wp-content/uploads/avatars/avatar-17-nc.jpg"
              alt="user profile"
            />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </DialogTrigger>
      </div>
    </nav>
  );
}

export default NavBar;
