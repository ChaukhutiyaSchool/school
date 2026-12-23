import Image from "next/image";
import React from "react";
import { poppins } from "@/utils/font";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const About = () => {
  return (
    <section
      aria-labelledby="about-beershiva-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Image with subtle offset dashed frame */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative w-full max-w-[420px] aspect-square">
            <div
              className="absolute -top-3.5 -left-3.5 sm:-top-4 sm:-left-4 w-full h-full rounded-2xl border border-dashed border-[#F2C6C4] pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(38,24,75,0.12)] bg-white">
              <Image
                src="/assets/image/about (1).png"
                alt="Beershiva School campus"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center rounded-full bg-[#FDF0F0] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#C93636]">
            Founded in 2010
          </span>

          <h2
            id="about-beershiva-heading"
            className={`${poppins.className} mt-4 text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight leading-tight`}
          >
            Beershiva School
          </h2>

          <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.75] text-[#5C5570]">
            Founded in 2010 in Chaukhutia by the late Shri and Smt. N. N. D.
            Bhatt, Beershiva School has evolved from 60 students to a leading
            educational institution. Our co-educational, English-medium school
            offers diverse courses including Humanities, Commerce, AI, Coding,
            Yoga, and Science. We boast modern facilities like state-of-the-art
            labs, a comprehensive library, and advanced computer labs. We are
            dedicated to holistic development, integrating sports, arts, and
            extracurricular activities to prepare students for future
            challenges.
          </p>

          <div className="mt-7">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg bg-[#34235C] hover:bg-[#251748] text-white text-xs sm:text-[13px] font-semibold px-5 py-2.5 shadow-[0_8px_20px_rgba(52,35,92,0.22)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565] focus-visible:ring-offset-2"
            >
              <span>Read More</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
