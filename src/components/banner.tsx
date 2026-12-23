import Image from "next/image";
import React from "react";
import Heading from "./heading";
import ShortDesc from "./shortDesc";

type props = {
  source: string;
  title: string;
  description: string;
};

const Banner = ({ source, title, description }: props) => {
  return (
    <section className="relative overflow-hidden h-56 sm:h-64 md:h-72 bg-[#251748] text-white">
      <Image
        src={source}
        fill
        sizes="100vw"
        alt={title}
        className="object-cover"
        priority
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#251748]/95 via-[#34235C]/80 to-[#251748]/55"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#E8524A] via-[#E8524A]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 h-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl">
          <div className="w-10 h-[3px] rounded-full bg-[#E8524A] mb-4" aria-hidden="true" />
          <Heading title={title} />
          <ShortDesc description={description} />
        </div>
      </div>
    </section>
  );
};

export default Banner;
