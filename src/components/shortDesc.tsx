import { poppins } from "@/utils/font";
import React from "react";

type ShortDescProps = {
  description: string;
};

const ShortDesc = ({ description }: ShortDescProps) => {
  return (
    <p
      className={`${poppins.className} pt-3 font-medium text-left text-sm sm:text-base md:text-lg text-white/85 leading-relaxed`}
    >
      {description}
    </p>
  );
};

export default ShortDesc;
