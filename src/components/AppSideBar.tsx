import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "./ui/sidebar";
import { Button } from "./ui/button";
import {
  Logout02Icon,
  MoneyBag02FreeIcons,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import ThemeButton from "./ThemeButton";

function Slidebar() {
  

  return (
    <section>
      <Sidebar>
        <SidebarHeader>
          <div id="logo" className="flex items-center gap-4">
            <div className="bg-zinc-800 text-white p-2 rounded-sm">
              <HugeiconsIcon icon={MoneyBag02FreeIcons} size={28} />
            </div>
            <h1 className="font-heading text-lg select-none">Zor Finance</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup></SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div id="footer" className="flex items-center justify-between gap-2">
            <Button variant="destructive" className="grow cursor-pointer">
              <HugeiconsIcon icon={Logout02Icon} />
              Logout
            </Button>
            <ThemeButton />
          </div>
        </SidebarFooter>
      </Sidebar>
    </section>
  );
}

export default Slidebar;
