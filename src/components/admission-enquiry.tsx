import Image from "next/image";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { poppins } from "@/utils/font";

const AdmissionEnquiry = () => {
  return (
    <section
      aria-labelledby="admission-cta-heading"
      className="relative overflow-hidden py-16 sm:py-20"
    >
      <Image
        src={"/assets/image/A C.jpg"}
        alt="Admission Enquiry"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#251748]/92 via-[#34235C]/88 to-[#251748]/92"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-5">
        <span className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">
          Admissions Open
        </span>
        <h2
          id="admission-cta-heading"
          className={`${poppins.className} text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance leading-tight`}
        >
          Your kids deserve the best education
        </h2>
        <div
          className="w-10 h-[3px] rounded-full bg-[#E8524A]"
          aria-hidden="true"
        />
        <Link
          href={"/registeration"}
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#E8524A] hover:bg-[#d9443c] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-7 py-3.5 shadow-[0_10px_28px_rgba(232,82,74,0.35)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#251748]"
        >
          <span>Admission Enquiry</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};

export default AdmissionEnquiry;
