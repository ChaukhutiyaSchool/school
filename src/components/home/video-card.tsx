import { poppins } from "@/utils/font";
import Link from "next/link";
import React from "react";

type VideoCardProps = {
  icon: React.ReactNode;
  iconBgClass: string;
  title: string;
  desc: string;
  link: string;
};

const VideoCard = ({
  icon,
  iconBgClass,
  title,
  desc,
  link,
}: VideoCardProps) => {
  return (
    <Link
      href={link}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565] focus-visible:ring-offset-2"
    >
      <article className="h-full rounded-2xl bg-white border border-[#EFEAF8] px-6 py-7 text-center shadow-[0_12px_36px_rgba(38,24,75,0.06)] transition-all duration-200 group-hover:shadow-[0_16px_44px_rgba(38,24,75,0.11)] group-hover:-translate-y-0.5 flex flex-col items-center">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${iconBgClass}`}
          aria-hidden="true"
        >
          {icon}
        </div>
        <h3
          className={`${poppins.className} text-base font-bold text-[#26184B] mb-2`}
        >
          {title}
        </h3>
        <p className="text-xs sm:text-[13px] text-[#78718C] leading-relaxed max-w-[210px]">
          {desc}
        </p>
      </article>
    </Link>
  );
};

export default VideoCard;
