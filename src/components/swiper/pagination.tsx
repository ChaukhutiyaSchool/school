"use client";

import { cn } from "@/lib/utils";
import React from "react";

const SLIDE_TABS = [
  "You Learn | We Educate",
  "You Evolve | We Adapt",
  "You Grow | We Build",
];

interface PaginationProps {
  currentIndex: number;
  goToSlide: (index: number) => void;
}

const Pagination = ({ currentIndex, goToSlide }: PaginationProps) => {
  return (
    <div className="flex justify-center mt-2 lg:mt-4">
      <div className="w-full relative h-14 gap-1 lg:gap-2 flex justify-between items-center">
        {SLIDE_TABS.map((label, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={label}
              type="button"
              onClick={() => goToSlide(index)}
              aria-pressed={isActive}
              className={cn(
                "w-full h-full flex justify-center items-center cursor-pointer transition-colors duration-200 px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white",
                isActive
                  ? "bg-[#3B2565]"
                  : "bg-[#DE4848] hover:bg-[#cc3d3d]"
              )}
            >
              <span className="text-center font-semibold text-white text-xs sm:text-sm lg:text-lg">
                {label}
              </span>
            </button>
          );
        })}

        <div
          aria-hidden="true"
          style={{
            width: 0,
            height: 0,
            borderLeft: "15px solid transparent",
            borderRight: "15px solid transparent",
            borderBottom: "30px solid #ffffff",
          }}
          className={cn(
            "absolute -top-8 lg:-top-10 z-20 pointer-events-none transition-all duration-300",
            currentIndex === 0 && "left-[14%] lg:left-[15.5%]",
            currentIndex === 1 && "left-[49%]",
            currentIndex === 2 && "left-[81%] lg:left-[82.5%]"
          )}
        />
      </div>
    </div>
  );
};

export default Pagination;
