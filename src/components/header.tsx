import { poppins } from "@/utils/font";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import MobileNav from "./mobile-nav";
import Nav from "./nav";

const Header = () => {
  return (
    <header
      className={`${poppins.className} sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 lg:h-[74px] flex items-center justify-between gap-4">
        <Link
          href="/"
          className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565] rounded-md"
        >
          <Image
            src="/assets/image/logo-1.jpg"
            alt="Beershiva School Chaukhutia"
            width={280}
            height={68}
            className="h-11 sm:h-12 lg:h-14 w-auto object-contain"
            priority
            quality={100}
          />
        </Link>

        <Nav />
        <MobileNav />
      </div>
    </header>
  );
};

export default Header;
