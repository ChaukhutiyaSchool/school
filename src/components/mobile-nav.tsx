"use client";

import React from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "./ui/button";
import { ArrowRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./nav-links";

const MobileNav = () => {
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button
            size="icon"
            variant="outline"
            aria-label="Open navigation menu"
            className="border-gray-200 text-[#34235C] hover:bg-[#FDECEC] hover:text-[#C93636]"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-72 sm:w-80">
          <SheetHeader className="text-left pb-4 border-b border-gray-100">
            <SheetTitle className="text-[#34235C] text-base font-bold">
              Beershiva School
            </SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="mt-4">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <SheetClose asChild>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "bg-[#FDECEC] text-[#C93636] font-semibold"
                            : "text-[#2A2344] hover:bg-gray-50 hover:text-[#C93636]"
                        )}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </SheetClose>
                  </li>
                );
              })}
              <li>
                <SheetClose asChild>
                  <Link
                    href="/contact-us"
                    aria-current={pathname === "/contact-us" ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      pathname === "/contact-us"
                        ? "bg-[#FDECEC] text-[#C93636] font-semibold"
                        : "text-[#2A2344] hover:bg-gray-50 hover:text-[#C93636]"
                    )}
                  >
                    <span>Contact Us</span>
                  </Link>
                </SheetClose>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <SheetClose asChild>
                <Link
                  href="/registeration"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#34235C] hover:bg-[#251748] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 transition-colors"
                >
                  <span>Online Registration</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </SheetClose>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileNav;
