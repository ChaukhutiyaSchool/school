import React from "react";
import { poppins } from "@/utils/font";
import Image from "next/image";

const About = () => {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center rounded-full bg-[#FDF0F0] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#C93636]">
            About
          </span>

          <h2
            className={`${poppins.className} mt-4 text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight leading-tight`}
          >
            Beershiva School
          </h2>
          <div
            className="w-10 h-[3px] rounded-full bg-[#E8524A] mt-2.5"
            aria-hidden="true"
          />

          <p className="text-[#5C5570] text-[14px] sm:text-[15px] leading-[1.75] mt-5">
            Established in the heart of Chaukhutia, Beershiva School began its
            January 2010, Under the visionary leadership of the late Shri and Smt N. N. D. Bhatt. starting with a few students, their dedication and
            inspiration have been pivotal in shaping the school&apos;s growth and
            commitment to educational excellence. Today, Beershiva School stands
            as a premier co-educational English-medium institution, renowned for
            its nurturing environment and comprehensive curriculum.
          </p>
          <p className="text-[#5C5570] text-[14px] sm:text-[15px] leading-[1.75] mt-4">
            Over the years, Beershiva School has expanded to accommodate a
            diverse student body and a dedicated faculty committed to holistic
            development. With a rich legacy of many years of academic excellence, our school features a library of over 3000 books and
            advanced facilities, including a well-equipped computer lab with 10 computers. Affiliated with CBSE and
            adhering to state government norms, we uphold rigorous standards in
            education to prepare students for a successful future.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-start">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(38,24,75,0.12)] border border-[#EFEBF7]">
            <Image
              src={"/assets/image/about c.png"}
              alt="About Image"
              fill
              sizes="(max-width: 1024px) 45vw, 240px"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[3/4] mt-8 sm:mt-12 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(38,24,75,0.12)] border border-[#EFEBF7]">
            <Image
              src={"/assets/image/about c (2).png"}
              alt="About Image"
              fill
              sizes="(max-width: 1024px) 45vw, 240px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
