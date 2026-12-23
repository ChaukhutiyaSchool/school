import { poppins } from "@/utils/font";
import React from "react";

type Props = {
  title: string;
};

const Heading3 = ({ title }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <h2
        className={`${poppins.className} font-extrabold text-3xl sm:text-4xl text-[#26184B] tracking-tight text-balance`}
      >
        {title}
      </h2>
      <div
        className="w-10 h-[3px] rounded-full bg-[#E8524A] mt-2.5"
        aria-hidden="true"
      />
    </div>
  );
};

export default Heading3;
