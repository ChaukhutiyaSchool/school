import { poppins } from "@/utils/font";
import Image from "next/image";
import React from "react";
import Heading3 from "../heading3";

const TOPPERS = Array.from({ length: 8 }, (_, idx) => ({
  id: idx,
  name: "Abhas Joshi",
  session: "(2019-20)",
  percentage: "78%",
  image: "/assets/image/topper1.png",
}));

const Topper = () => {
  return (
    <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading3 title="Class 12th Toppers" />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOPPERS.map((topper) => (
            <article
              key={topper.id}
              className="rounded-2xl overflow-hidden bg-white border border-[#EFEBF7] shadow-[0_14px_34px_rgba(38,24,75,0.08)] hover:shadow-[0_18px_42px_rgba(38,24,75,0.14)] transition-all duration-300"
            >
              <div className="bg-[#34235C] px-4 py-2.5 flex items-center justify-between text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/85">
                  {topper.session}
                </span>
                <span className={`${poppins.className} text-sm font-extrabold`}>
                  {topper.percentage}
                </span>
              </div>

              <div className="relative aspect-[3/3.4] w-full overflow-hidden bg-[#FAF9FC]">
                <Image
                  src={topper.image}
                  alt={topper.name}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 250px"
                  className="object-cover object-top"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#26184B] via-[#26184B]/80 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className={`${poppins.className} font-bold text-sm truncate`}>
                    {topper.name}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Topper;
