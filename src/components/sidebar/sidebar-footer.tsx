"use client";

import React from "react";
import Link from "next/link";
import { Button } from "../ui/button";


export function SidebarFooter() {
  return (
    <div className="px-4 py-4">
      <div className="border-t pt-3">
        <Link href="/account" className="block text-sm text-gray-700 hover:text-gray-900">
          Account
        </Link>
        <Button
>
          Sign out
        </Button>
      </div>
    </div>
  );
}
