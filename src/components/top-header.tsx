import { poppins } from "@/utils/font";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import React from "react";

const TopHeader = () => {
  return (
    <div
      className={`${poppins.className} bg-[#251748] text-white/90 border-b border-white/10 text-xs`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href="mailto:beershivaschool2010@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#EB5757] shrink-0" aria-hidden="true" />
            <span>beershivaschool2010@gmail.com</span>
          </a>
          <a
            href="tel:+918126967199"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#EB5757] shrink-0" aria-hidden="true" />
            <span>+91 81269 67199</span>
          </a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <div className="inline-flex items-center gap-1.5 text-white/85">
            <MapPin className="w-3.5 h-3.5 text-[#EB5757] shrink-0" aria-hidden="true" />
            <span>Chaukhutia, Uttarakhand</span>
          </div>
          <span className="text-white/25 select-none" aria-hidden="true">
            |
          </span>
          <Link
            href="/registeration"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EB5757] hover:bg-[#d9443c] text-white font-semibold text-[11px] uppercase tracking-wider px-3.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#251748]"
          >
            <span>Online Registration</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
