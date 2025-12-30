"use client";

import Link from "next/link";
import React from "react";

export type SidebarHeaderProps = Readonly<{
  title?: string;
  subtitle?: string;
}>;

export function SidebarHeader({ title = "Create SaaS", subtitle }: SidebarHeaderProps) {
  return (
    <div className="flex items-center gap-2 px-4 py-4">
      <Link href="/" className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-md bg-gradient-to-br from-blue-600 to-indigo-600" />
        <div>
          <div className="text-sm font-semibold">{title}</div>
          {subtitle ? <div className="text-xs text-gray-500">{subtitle}</div> : null}
        </div>
      </Link>
    </div>
  );
}
