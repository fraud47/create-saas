"use client";

import React from "react";
import { SidebarHeader } from "./sidebar-header";
import { SidebarNav } from "./sidebar-nav";
import { SidebarFooter } from "./sidebar-footer";

export type SidebarProps = Readonly<{
  children?: React.ReactNode;
}>;

export default function Sidebar({ children }: SidebarProps) {
  return (
    <aside className="flex h-screen w-72 flex-col border-r bg-white text-gray-900">
      <SidebarHeader />

      <div className="flex-1 overflow-auto py-4">
        {children ?? <SidebarNav />}
      </div>

      <SidebarFooter />
    </aside>
  );
}
