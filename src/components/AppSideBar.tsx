"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "./ui/sidebar";
import { Button } from "./ui/button";
import {
  Logout02Icon,
  MoneyBag02FreeIcons,
  Home01FreeIcons,
  TransactionFreeIcons,
  AnalyticsUpFreeIcons,
  Setting07FreeIcons,
  Wallet01FreeIcons,
  Task01FreeIcons
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import ThemeButton from "./ThemeButton";

const menuItems = [
  { icon: Home01FreeIcons, label: "Dashboard", active: true },
  { icon: TransactionFreeIcons, label: "Transactions" },
  { icon: Wallet01FreeIcons, label: "Budgeting" },
  { icon: AnalyticsUpFreeIcons, label: "Analytics" },
  { icon: Task01FreeIcons, label: "Reports" },
  { icon: Setting07FreeIcons, label: "Settings" },
];

function Slidebar() {
  const { state } = useSidebar();

  return (
    <section>
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader className={`${state == "collapsed" && "px-0 pb-4"}`}>
          <div
            id="logo"
            className={`flex ${state == "collapsed" && "flex-col"} items-center gap-4`}
          >
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-sm">
              <HugeiconsIcon icon={MoneyBag02FreeIcons} size={28} />
            </div>
            {state == "expanded" && (
              <h1 className="font-heading font-bold text-xl select-none">Zor Finance</h1>
            )}
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu className="gap-2">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    isActive={item.active}
                    tooltip={item.label}
                    className="h-10 hover:bg-accent transition-colors cursor-default"
                  >
                    <HugeiconsIcon icon={item.icon} size={20} />
                    {state === "expanded" && <span>{item.label}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className={`${state == "collapsed" && "px-0"}`}>
          <div
            id="footer"
            className={`flex flex-col ${state == "expanded" && "flex-row"} items-center justify-between gap-2`}
          >
            <Button variant="destructive" className="grow cursor-pointer h-10">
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
