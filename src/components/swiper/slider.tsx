"use client";

import React, { useState } from "react";
import Pagination from "./pagination";
import { poppins } from "@/utils/font";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HERO_SLIDES = [
  {
    tagline:
      "Empowering students with knowledge, values, and skills for a brighter future.",
    fallbackImage: "/assets/image/about c main.jpg",
  },
  {
    tagline:
      "Cultivating adaptability and resilience to thrive in a changing world.",
    fallbackImage: "/assets/image/music.jpg",
  },
  {
    tagline:
      "Fostering holistic development to build well-rounded individuals.",
    fallbackImage: "/assets/image/library.jpg",
  },
];

const Slider = ({
  source,
}: {
  source?: {
    homeVideoBanner?: {
      url: string;
    }[];
  };
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full mx-auto overflow-hidden">
      <div
        className="flex transition-transform duration-500 motion-reduce:transition-none"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {HERO_SLIDES.map((slide, index) => {
          const videoUrl = source?.homeVideoBanner?.[index]?.url;
          const HeadingTag = index === 0 ? "h1" : "p";

          return (
            <div
              key={index}
              className="relative min-w-full min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] flex items-center justify-center overflow-hidden bg-[#1E1438]"
              aria-hidden={currentIndex !== index}
            >
              {/* Fallback/LCP backdrop image */}
              <img
                src={slide.fallbackImage}
                alt="Beershiva Public School Chaukhutia campus"
                fetchPriority={index === 0 ? "high" : "low"}
                loading={index === 0 ? undefined : "lazy"}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {videoUrl && (
                <video
                  src={videoUrl}
                  poster={slide.fallbackImage}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}

              {/* Atmospheric dark-purple gradient overlay matching reference */}
              <div
                className="absolute inset-0 bg-gradient-to-b from-[#1E1438]/75 via-[#261947]/65 to-[#170F2B]/85"
                aria-hidden="true"
              />

              {/* Centered hero stack */}
              <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12 text-center flex flex-col items-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-white/95 shadow-sm mb-4">
                  <span
                    className="w-2 h-2 rounded-full bg-[#EB5757] shrink-0"
                    aria-hidden="true"
                  />
                  <span>CBSE Affiliated • Est. 2010 • Chaukhutia</span>
                </div>

                <p
                  className={`${poppins.className} text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-white/90 mb-2`}
                >
                  Welcome To
                </p>

                <HeadingTag
                  className={`${poppins.className} text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-white tracking-tight leading-[1.08] drop-shadow-md`}
                >
                  Beershiva Public
                  <br />
                  School
                </HeadingTag>

                <p
                  className={`${poppins.className} mt-2.5 text-sm sm:text-base font-bold uppercase tracking-[0.32em] text-[#F28B82]`}
                >
                  Chaukhutia
                </p>

                <p className="mt-4 max-w-2xl text-sm sm:text-base md:text-lg text-white/90 font-normal leading-relaxed">
                  {slide.tagline}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/registeration"
                    tabIndex={currentIndex === index ? undefined : -1}
                    className="inline-flex items-center gap-2 rounded-full bg-[#EB5757] hover:bg-[#D9443C] text-white font-semibold text-sm px-7 py-3 shadow-lg shadow-[#EB5757]/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1438]"
                  >
                    <span>Join Our School</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/about"
                    tabIndex={currentIndex === index ? undefined : -1}
                    className="inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-semibold text-sm px-7 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1438]"
                  >
                    Learn About Us
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Pagination currentIndex={currentIndex} goToSlide={goToSlide} />
    </div>
  );
};

export default Slider;
