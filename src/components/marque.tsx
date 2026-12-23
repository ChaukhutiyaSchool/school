"use client";

import { poppins } from "@/utils/font";
import { Pause, Play } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

const ANNOUNCEMENTS = [
  "Beershiva Public School, Chaukhutia",
  "Admissions Open for Session 2027-2028 (Play Group to Class XII)",
  "Online Registration Open — Apply Now",
  "CBSE Affiliated • Est. 2010 • Beershiva Public School, Chaukhutia",
];

const Marque = () => {
  const [paused, setPaused] = useState(false);

  const renderGroup = (isDuplicate = false) => (
    <div
      className="flex items-center shrink-0"
      aria-hidden={isDuplicate ? "true" : undefined}
    >
      {ANNOUNCEMENTS.map((text, index) => (
        <Link
          key={`${isDuplicate ? "dup" : "main"}-${index}`}
          href="/registeration"
          tabIndex={isDuplicate ? -1 : undefined}
          className="inline-flex items-center gap-2.5 px-6 py-2 text-xs sm:text-[13px] font-medium text-white/95 hover:text-white whitespace-nowrap transition-colors"
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#EB5757] shrink-0"
            aria-hidden="true"
          />
          <span>{text}</span>
        </Link>
      ))}
    </div>
  );

  return (
    <div
      className={`${poppins.className} ticker-wrapper relative bg-[#382362] border-y border-white/10 text-white overflow-hidden`}
      role="region"
      aria-label="School announcements"
    >
      <div
        className="ticker-track motion-reduce:overflow-x-auto motion-reduce:w-full"
        data-paused={paused ? "true" : "false"}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>

      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-label={paused ? "Play announcements" : "Pause announcements"}
        className="hidden sm:inline-flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#251748]/90 hover:bg-[#251748] text-white/85 hover:text-white border border-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {paused ? (
          <Play className="w-3 h-3" aria-hidden="true" />
        ) : (
          <Pause className="w-3 h-3" aria-hidden="true" />
        )}
      </button>
    </div>
  );
};

export default Marque;
