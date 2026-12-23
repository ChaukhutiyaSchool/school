import React from "react";
import Heading3 from "../heading3";
import { poppins } from "@/utils/font";

const Sessions = () => {
  return (
    <section className="bg-[#F8F5FD] border-y border-[#ECE6FA] py-14 sm:py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading3 title="Session 2027-2028" />

        <p className="text-[#5C5570] text-sm sm:text-[15px] leading-[1.75] text-center max-w-3xl mx-auto mt-5">
          At{" "}
          <span className="text-[#26184B] font-bold">
            Beershiva Public School, Chaukhutia
          </span>{" "}
          we stand for respect towards a learner. Our aim is to impart to our
          student’s superior education in a safe environment which is conducive
          for creating academic and co-curricular excellence and empower our
          students with skills as critical thinking, problem solving, cognitive
          and somatic abilities to shape them as versatile individuals who are
          paragons of collaboration and teamwork, creativity and imagination.
        </p>

        <div className="mt-10 overflow-x-auto rounded-2xl bg-white border border-[#EFEBF7] shadow-[0_14px_36px_rgba(38,24,75,0.06)]">
          <table className="w-full text-sm sm:text-[15px] min-w-[700px] text-left">
            <thead>
              <tr className="bg-gradient-to-r from-[#34235C] to-[#251748] text-white">
                <th className={`${poppins.className} font-bold py-4 px-6 w-24`}>
                  Section
                </th>
                <th className={`${poppins.className} font-bold py-4 px-6 w-72`}>
                  Classes
                </th>
                <th className={`${poppins.className} font-bold py-4 px-6`}>
                  Subjects
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEBF7]">
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className="py-4 px-6">
                  <span className="inline-flex items-center justify-center rounded-full bg-[#FDF0F0] text-[#C93636] font-bold text-xs px-3 py-1">
                    (A)
                  </span>
                </td>
                <td className={`${poppins.className} font-semibold text-[#26184B] py-4 px-6`}>
                  Primary (Subject taught in I to V)
                </td>
                <td className="text-[#5C5570] leading-relaxed py-4 px-6">
                  English, Hindi, Mathematics, General Science, Social Studies,
                  Sanskrit (V Std.), General Knowledge, Moral Science, Music,
                  Painting &amp; Computer.
                </td>
              </tr>
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className="py-4 px-6">
                  <span className="inline-flex items-center justify-center rounded-full bg-[#FDF0F0] text-[#C93636] font-bold text-xs px-3 py-1">
                    (B)
                  </span>
                </td>
                <td className={`${poppins.className} font-semibold text-[#26184B] py-4 px-6`}>
                  Middle (VI, VII, VIII)
                </td>
                <td className="text-[#5C5570] leading-relaxed py-4 px-6">
                  English, Hindi, Mathematics, General Science, Social Studies,
                  Sanskrit, General Knowledge, Moral Science, Music, Painting &amp;
                  Computer.
                </td>
              </tr>
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className="py-4 px-6">
                  <span className="inline-flex items-center justify-center rounded-full bg-[#FDF0F0] text-[#C93636] font-bold text-xs px-3 py-1">
                    (C)
                  </span>
                </td>
                <td className={`${poppins.className} font-semibold text-[#26184B] py-4 px-6`}>
                  Secondary (IX &amp; X)
                </td>
                <td className="text-[#5C5570] leading-relaxed py-4 px-6">
                  English, Hindi, Mathematics, General Science, Social Studies,
                  Work Experience &amp; Physical health Education, Art and Computer.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Sessions;
