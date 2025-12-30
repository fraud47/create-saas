"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";


export type NavItemProps = Readonly<{
  href: string;
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}>;

export function NavItem({ href, label, icon, active, onClick }: NavItemProps) {
  return (
    <li>
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "flex items-center gap-3  px-3 py-2 text-sm transition-colors",
          active
            ? "border-r-4  border-primary"
            : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
        )}
      >
        {icon ? <span className="h-4 w-4">{icon}</span> : null}
        <span className="truncate">{label}</span>
      </Link>
    </li>
  );
}
