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
  const { state, isMobile } = useSidebar();
  
  // On mobile, the sidebar is either open (as a full drawer) or closed.
  // When it's open on mobile, we always want it to look "expanded".
  const isExpanded = state === "expanded" || isMobile;
  const isCollapsed = state === "collapsed" && !isMobile;

  return (
    <section>
      <Sidebar variant="sidebar" collapsible="icon">
        <SidebarHeader className={`${isCollapsed && "px-0 pb-4"}`}>
          <div
            id="logo"
            className={`flex ${isCollapsed && "flex-col"} items-center gap-4`}
          >
            <div className="bg-primary text-primary-foreground p-1.5 rounded-sm shadow-sm">
              <HugeiconsIcon icon={MoneyBag02FreeIcons} size={28} />
            </div>
            {isExpanded && (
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
                    {isExpanded && <span>{item.label}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className={`${isCollapsed && "px-0"}`}>
          <div
            id="footer"
            className={`flex flex-col ${isExpanded && "flex-row"} items-center justify-between gap-2`}
          >
            <Button variant="destructive" className="grow cursor-pointer h-10">
              <HugeiconsIcon icon={Logout02Icon} />
              {isExpanded && <span>Logout</span>}
            </Button>
            <ThemeButton />
          </div>
        </SidebarFooter>
      </Sidebar>
    </section>
  );
}

export default Slidebar;
