import { poppins } from "@/utils/font";
import React from "react";

type Props = {
  title: string;
};

const Heading = ({ title }: Props) => {
  return (
    <h1
      className={`${poppins.className} font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white text-balance leading-tight`}
    >
      {title}
    </h1>
  );
};

export default Heading;
