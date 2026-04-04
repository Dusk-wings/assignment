"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  useSidebar,
} from "./ui/sidebar";
import { Button } from "./ui/button";
import { Logout02Icon, MoneyBag02FreeIcons } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import ThemeButton from "./ThemeButton";

function Slidebar() {
  const { state } = useSidebar();

  return (
    <section>
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader className={`${state == "collapsed" && "px-0"}`}>
          <div
            id="logo"
            className={`flex ${state == "collapsed" && "flex-col"} items-center gap-4`}
          >
            <div className="bg-zinc-800 text-white p-1 rounded-sm">
              <HugeiconsIcon icon={MoneyBag02FreeIcons} size={28} />
            </div>
            {state == "expanded" && (
              <h1 className="font-heading text-lg select-none">Zor Finance</h1>
            )}
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup></SidebarGroup>
        </SidebarContent>
        <SidebarFooter className={`${state == "collapsed" && "px-0"}`}>
          <div
            id="footer"
            className={`flex flex-col ${state == "expanded" && "flex-row"} items-center justify-between gap-2`}
          >
            <Button variant="destructive" className="grow cursor-pointer">
              <HugeiconsIcon icon={Logout02Icon} />
              {state === "expanded" && <span>Logout</span>}
            </Button>
            <ThemeButton />
          </div>
        </SidebarFooter>
      </Sidebar>
    </section>
  );
}

export default Slidebar;
