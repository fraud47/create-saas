"use client";

import React from "react";
import { NavItem } from "./nav-item";
import { Home, Settings, Box } from "lucide-react";

export type SidebarNavItem = Readonly<{
  label: string;
  href: string;
  icon?: React.ReactNode;
  active?: boolean;
}>;

export type SidebarNavProps = Readonly<{
  items?: SidebarNavItem[];
}>;

export function SidebarNav({
  items = [
    { label: "Home", href: "/dashboard/home", icon: <Home size={14} /> },
    { label: "Dashboard", href: "/dashboard", icon: <Box size={14} />, active: true },
    { label: "Settings", href: "/dashboard/settings", icon: <Settings size={14} /> },
  ],
}: SidebarNavProps) {
  return (
    <nav aria-label="Main navigation">
      <ul className="flex flex-col gap-1">
        {items.map((it) => (
          <NavItem key={it.href} href={it.href} label={it.label} icon={it.icon} active={it.active} />
        ))}
      </ul>
    </nav>
  );
}
