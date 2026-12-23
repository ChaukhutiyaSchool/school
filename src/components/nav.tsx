"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { NAV_LINKS } from "./nav-links";

const Nav = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
      <ul className="flex items-center gap-0.5 xl:gap-1">
        {NAV_LINKS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex items-center px-2.5 xl:px-3 py-1.5 rounded-md text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565]",
                  isActive
                    ? "bg-[#FDECEC] text-[#C93636] font-semibold"
                    : "text-[#2A2344] hover:text-[#C93636] hover:bg-gray-50"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/registeration"
        aria-current={pathname === "/registeration" ? "page" : undefined}
        className="ml-2 inline-flex items-center justify-center rounded-full bg-[#34235C] hover:bg-[#251748] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 shadow-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565] focus-visible:ring-offset-2"
      >
        Register
      </Link>
    </nav>
  );
};

export default Nav;
