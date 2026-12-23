import { Award, BookMarked, CalendarDays, ShieldCheck } from "lucide-react";
import React from "react";
import { poppins } from "@/utils/font";

const STATS = [
  {
    value: "2010",
    label: "Year Established",
    featured: false,
    icon: CalendarDays,
  },
  {
    value: "16+",
    label: "Years at Chaukhutia",
    featured: true,
    icon: Award,
  },
  {
    value: "CBSE",
    label: "Affiliated Curriculum",
    featured: false,
    icon: ShieldCheck,
  },
  {
    value: "3530584",
    label: "Affiliation Number",
    featured: false,
    icon: BookMarked,
  },
];

const IconCard = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-10">
      {STATS.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className={
              stat.featured
                ? "rounded-2xl bg-gradient-to-br from-[#3E2A6E] to-[#2C1C52] text-white p-6 sm:p-7 flex flex-col items-center text-center shadow-[0_14px_36px_rgba(38,24,75,0.18)]"
                : "rounded-2xl bg-white border border-[#EFEBF7] p-6 sm:p-7 flex flex-col items-center text-center shadow-[0_8px_28px_rgba(38,24,75,0.05)]"
            }
          >
            <div
              className={
                stat.featured
                  ? "w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white"
                  : "w-12 h-12 rounded-xl bg-[#FDF0F0] flex items-center justify-center text-[#E8524A]"
              }
            >
              <Icon className="w-6 h-6" />
            </div>
            <p
              className={`${poppins.className} text-2xl sm:text-3xl font-extrabold mt-4 ${
                stat.featured ? "text-white" : "text-[#26184B]"
              }`}
            >
              {stat.value}
            </p>
            <p
              className={`text-xs sm:text-sm font-medium mt-1 ${
                stat.featured ? "text-white/80" : "text-[#6B6480]"
              }`}
            >
              {stat.label}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default IconCard;
