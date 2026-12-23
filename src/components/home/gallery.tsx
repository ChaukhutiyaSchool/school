import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRight } from "lucide-react";
import { poppins } from "@/utils/font";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const Gallery = ({
  image,
}: {
  image: {
    url: string;
  }[];
}) => {
  return (
    <section
      aria-labelledby="home-gallery-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-[#FDF0F0] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#C93636]">
            Campus Life
          </span>
          <h2
            id="home-gallery-heading"
            className={`${poppins.className} mt-3 text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight`}
          >
            Gallery
          </h2>
          <div
            className="w-10 h-[3px] rounded-full bg-[#E8524A] mx-auto mt-2.5"
            aria-hidden="true"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {image?.map((uri, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#FAF9FC] border border-[#EFEBF7] shadow-[0_8px_28px_rgba(38,24,75,0.06)] hover:shadow-[0_18px_40px_rgba(38,24,75,0.14)] transition-all duration-300"
            >
              <Image
                src={uri.url}
                alt={`Beershiva School gallery image ${index + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                quality={100}
              />
            </div>
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-[#34235C] hover:bg-[#251748] text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-md shadow-[#34235C]/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565] focus-visible:ring-offset-2"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
