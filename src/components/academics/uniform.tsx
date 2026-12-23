import React from "react";
import Heading3 from "../heading3";
import Image from "next/image";
import { poppins } from "@/utils/font";

const Uniform = () => {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading3 title="School Uniform" />
        <p className="text-[#5C5570] text-sm sm:text-[15px] leading-[1.75] text-center max-w-3xl mx-auto mt-5">
          Students must come to the school in proper school uniform on all
          occasions. All students are required to wear school uniform as per the
          specifications given. Students must come to the school in proper
          school uniform on all occasions.
        </p>

        <div className="mt-10 overflow-x-auto rounded-2xl bg-white border border-[#EFEBF7] shadow-[0_14px_36px_rgba(38,24,75,0.06)]">
          <table className="w-full text-sm sm:text-[15px] min-w-[780px] text-left">
            <thead>
              <tr className="bg-gradient-to-r from-[#34235C] to-[#251748] text-white">
                <th className={`${poppins.className} font-bold py-4 px-5 w-36`}></th>
                <th className={`${poppins.className} font-bold py-4 px-5`}>
                  Summer Uniform
                </th>
                <th className={`${poppins.className} font-bold py-4 px-5`}>
                  Winter Uniform
                </th>
                <th className={`${poppins.className} font-bold py-4 px-5`}>
                  PT Uniform
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEBF7]">
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className="py-5 px-5">
                  <div className="flex justify-center items-center w-24 h-24 rounded-2xl p-4 bg-[#F3EFFB] border border-[#E5DDF7]">
                    <Image
                      src={"/assets/image/man (1).svg"}
                      alt="Boys Uniform Icon"
                      width={80}
                      height={80}
                    />
                  </div>
                </td>
                <td className="py-5 px-5 text-[#5C5570] leading-relaxed align-top">
                  Classes I to X - White Shirt (Short sleeves), Blue Black Pants and shorts for boys below 5&apos; height, Black Shoes and blue black socks with stripes, Sardar Boys Dastar (Black).
                </td>
                <td className="py-5 px-5 text-[#5C5570] leading-relaxed align-top">
                  Classes I to X - Worsted Grey Pants (Only for hill schools), White Shirt with School Tie, blue black pullover with school stripes, Blue Black Blazer with School Crest. Grey Woolen Socks and Black Shoes, Black dastar for Sardar Boys.
                </td>
                <td className="py-5 px-5 text-[#5C5570] leading-relaxed align-top">
                  Shirt house colour, pant/skirt blue black cotton, white tennis shoes and white socks.
                </td>
              </tr>
              <tr className="hover:bg-[#FAF9FC] transition-colors">
                <td className="py-5 px-5">
                  <div className="flex justify-center items-center w-24 h-24 rounded-2xl p-4 bg-[#FDF0F0] border border-[#F2C6C4]">
                    <Image
                      src={"/assets/image/man (2).svg"}
                      alt="Girls Uniform Icon"
                      width={80}
                      height={80}
                    />
                  </div>
                </td>
                <td className="py-5 px-5 text-[#5C5570] leading-relaxed align-top">
                  (Class I to X) - Blue Black Skirt and White blouse. Black Shoes and Blue Black socks with stripes, Black ribbon.
                </td>
                <td className="py-5 px-5 text-[#5C5570] leading-relaxed align-top">
                  (Class I to X) - Worsted grey skirt (Only for hill schools) white blouse with school tie. Blue black pullover with school stripes, Blue Black Blazer with School Crest, Woolen Stocking and black Shoes, Black ribbon.
                </td>
                <td className="py-5 px-5 text-[#5C5570] leading-relaxed align-top">
                  Shirt house colour, pant/skirt blue black cotton, white tennis shoes and white socks.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Uniform;
