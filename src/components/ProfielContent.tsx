import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

function ProfielContent() {
  return (
    <div>
      <div>
        <Avatar>
          <AvatarImage
            src="https://writersinkyoto.b-cdn.net/wp-content/uploads/avatars/avatar-17-nc.jpg"
            alt="user profile"
          />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}

export default ProfielContent;
