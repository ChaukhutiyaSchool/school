import React from "react";
import Image from "next/image";
import { poppins } from "@/utils/font";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const BRANCHES = [
  {
    href: "https://www.beershebaschool.in/",
    image: "/assets/image/haldwani (1).png",
    name: "Beersheba Sr. Sec. School",
    city: "Haldwani",
  },
  {
    href: "https://www.beershebaalmora.in/",
    image: "/assets/image/haldwani (1).png",
    name: "Beersheba Sr. Sec. School",
    city: "Almora",
  },
  {
    href: "https://www.beershiva.in/",
    image: "/assets/image/BEERSHIBA SCHOOL (2).jpg",
    name: "NNDM Beershiva School",
    city: "Ranikhet",
  },
  {
    href: "https://www.beershivachaukhutia.in/",
    image: "/assets/image/BEERSHIBA SCHOOL (2).jpg",
    name: "Beershiva School",
    city: "Chaukhutia",
  },
];

const Branches = () => {
  return (
    <section
      aria-labelledby="our-branches-heading"
      className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20 border-y border-[#ECE6FA]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-[#EFE9FA] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#3B2565]">
            Our Network
          </span>
          <h2
            id="our-branches-heading"
            className={`${poppins.className} mt-3 text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight`}
          >
            Our Branches
          </h2>
          <div
            className="w-10 h-[3px] rounded-full bg-[#E8524A] mx-auto mt-2.5"
            aria-hidden="true"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BRANCHES.map((branch) => (
            <Link
              key={branch.href}
              href={branch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-white border border-[#EFEBF7] px-5 py-8 flex flex-col items-center text-center shadow-[0_8px_28px_rgba(38,24,75,0.05)] hover:shadow-[0_18px_40px_rgba(38,24,75,0.12)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#F8F5FD] border border-[#EFEBF7] flex items-center justify-center p-1.5 shadow-sm">
                <Image
                  src={branch.image}
                  alt={branch.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <h3
                className={`${poppins.className} mt-5 text-base font-bold text-[#26184B] group-hover:text-[#C93636] leading-snug transition-colors`}
              >
                {branch.name}
              </h3>
              <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#6E6784]">
                <span>{branch.city}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#E8524A]" aria-hidden="true" />
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branches;
