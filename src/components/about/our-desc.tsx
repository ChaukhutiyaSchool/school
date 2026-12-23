import React from "react";
import Heading3 from "../heading3";
import IconCard from "./icon-card";
import { Eye, Goal } from "lucide-react";
import { poppins } from "@/utils/font";

const OurDesc = () => {
  return (
    <section className="bg-[#F8F5FD] border-y border-[#ECE6FA] py-14 sm:py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading3 title="Milestones of Excellence" />
        <p className="text-[#5C5570] text-sm sm:text-[15px] leading-[1.75] text-center max-w-3xl mx-auto mt-4">
          At Beershiva School, we take pride in our rich legacy of excellence,
          supported by a vibrant community of alumni, advanced facilities, and a
          comprehensive library. We are dedicated to providing quality education
          and fostering holistic development, preparing students to excel in a
          dynamic world.
        </p>

        <IconCard />

        <p className="text-[#5C5570] text-sm sm:text-[15px] leading-[1.75] max-w-3xl mx-auto text-center">
          Beershiva Public School, located at Village Chinoni, Chaukhutia
          (Almora), opened on February 4, 2010, as a co-educational
          English-medium school. It is part of the Beersheba Group of
          Institutions, founded by the late Shri and Smt. N. N. D. Bhatt (whose
          first campus began on July 4, 1977). The school&apos;s growth and
          commitment to quality education reflect their enduring vision.
        </p>

        <div className="max-w-4xl mx-auto mt-10 overflow-x-auto rounded-2xl bg-white border border-[#EFEBF7] shadow-[0_14px_36px_rgba(38,24,75,0.06)]">
          <table className="w-full text-sm sm:text-[15px] text-left">
            <tbody className="divide-y divide-[#EFEBF7]">
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className={`${poppins.className} font-semibold text-[#26184B] py-4 px-6 w-1/2`}>
                  Medium of Instruction :
                </td>
                <td className="text-[#5C5570] py-4 px-6">English</td>
              </tr>
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className={`${poppins.className} font-semibold text-[#26184B] py-4 px-6`}>
                  Board Affiliated to:
                </td>
                <td className="text-[#5C5570] py-4 px-6">C.B.S.E.</td>
              </tr>
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className={`${poppins.className} font-semibold text-[#26184B] py-4 px-6`}>
                  Affiliation No:
                </td>
                <td className="text-[#5C5570] py-4 px-6">3530584</td>
              </tr>
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className={`${poppins.className} font-semibold text-[#26184B] py-4 px-6`}>
                  Affiliation Status:
                </td>
                <td className="text-[#5C5570] py-4 px-6">
                  April 1, 2023 to March 31, 2028
                </td>
              </tr>
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className={`${poppins.className} font-semibold text-[#26184B] py-4 px-6`}>
                  Norms followed for Fixing Fees:
                </td>
                <td className="text-[#5C5570] py-4 px-6">
                  As per State Government
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <article className="rounded-2xl bg-gradient-to-br from-[#3E2A6E] to-[#2C1C52] text-white p-7 shadow-[0_14px_36px_rgba(38,24,75,0.16)]">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                <Goal className="w-6 h-6 text-[#EB5757]" />
              </div>
              <h3 className={`${poppins.className} text-xl font-extrabold`}>
                Our Mission
              </h3>
            </div>
            <p className="mt-4 text-sm text-white/85 leading-[1.75]">
              At Beershiva School, Chaukhutia, our mission is to foster a
              nurturing and inclusive learning environment that empowers students
              to reach their full potential. We strive to instill a passion for
              learning, critical thinking skills, and values that prepare our
              students to become responsible global citizens. Through innovative
              teaching methods and a holistic educational approach, we aim to
              cultivate lifelong learners equipped to tackle the challenges of a
              dynamic world.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#EFEBF7] p-7 shadow-[0_14px_36px_rgba(38,24,75,0.06)]">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-xl bg-[#FDF0F0] flex items-center justify-center shrink-0">
                <Eye className="w-6 h-6 text-[#E8524A]" />
              </div>
              <h3
                className={`${poppins.className} text-[#26184B] text-xl font-extrabold`}
              >
                Our Vision
              </h3>
            </div>
            <p className="mt-4 text-sm text-[#5C5570] leading-[1.75]">
              At Beershiva School, we envision a future where every student is
              empowered to achieve their full potential. We strive to cultivate a
              dynamic learning environment that fosters curiosity, creativity, and
              critical thinking. Our goal is to inspire lifelong learners who
              embrace diversity, uphold integrity, and contribute positively to
              society. Through innovative education and holistic development, we
              aim to nurture responsible global citizens equipped to thrive in an
              ever-changing world.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default OurDesc;
