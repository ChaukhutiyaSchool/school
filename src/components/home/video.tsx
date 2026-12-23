import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Presentation,
  School,
  Sparkles,
} from "lucide-react";
import { poppins } from "@/utils/font";
import VideoCard from "./video-card";
import HighlightsCarousel, { FeaturedItem } from "./highlights-carousel";

const FEATURE_CARDS = [
  {
    title: "Modern Campus",
    desc: "Innovative learning spaces designed for academic growth.",
    link: "/image-gallery/cm5mnfbsx02mx07o1cneh7g2p",
    iconBgClass: "bg-[#F4F0FD] text-[#5B3E96]",
    icon: <School className="w-5 h-5" />,
  },
  {
    title: "Expert Faculty",
    desc: "Passionate educators committed to student success.",
    link: "/image-gallery/cm5mnegp902d807o727z5rmcy",
    iconBgClass: "bg-[#EDF9F1] text-[#2E9E5B]",
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    title: "Rich Library",
    desc: "Extensive resources and digital learning tools.",
    link: "/image-gallery/cm5moi6bh037107o75b1f654h",
    iconBgClass: "bg-[#F2F2F8] text-[#45396B]",
    icon: <GraduationCap className="w-5 h-5" />,
  },
  {
    title: "Smart Learning",
    desc: "Next-gen technology integrated into every classroom.",
    link: "/image-gallery/cm5moitf803ei07o1bwivnwd7",
    iconBgClass: "bg-[#FFF2EE] text-[#E8634A]",
    icon: <Presentation className="w-5 h-5" />,
  },
];

const Video = ({ featured }: { featured: FeaturedItem[] }) => {
  return (
    <section
      aria-labelledby="leading-school-heading"
      className="relative overflow-hidden bg-[#F8F5FD]"
    >
      {/* Subtle ambient background glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#EAE0FB]/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 right-0 w-[440px] h-[440px] rounded-full bg-[#FBEAEB]/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE9FA] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#3B2565]">
            <Sparkles className="w-3.5 h-3.5 text-[#E8524A]" aria-hidden="true" />
            <span>Est. 2010 • Chaukhutia, Uttarakhand</span>
          </div>

          <h2
            id="leading-school-heading"
            className={`${poppins.className} mt-4 text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#26184B] tracking-tight leading-[1.15]`}
          >
            Leading School
            <br />
            <span className="text-[#E8524A]">in City</span> Since 2010
          </h2>

          <div
            className="w-10 h-1 rounded-full bg-[#E8524A] mt-3.5"
            aria-hidden="true"
          />

          <p className="mt-5 text-[15px] leading-relaxed text-[#524B69] max-w-xl">
            Empowering minds and inspiring futures for over a decade, Beershiva
            Public School in Chaukhutia stands as a beacon of educational
            excellence—nurturing confident, compassionate, and capable learners
            through academic rigor and holistic development.
          </p>

          {/* 3 Stat Mini-Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-7 max-w-xl">
            <div className="rounded-xl bg-white border border-[#EDE7F6] px-4 py-3.5 shadow-[0_4px_20px_rgba(38,24,75,0.04)]">
              <p
                className={`${poppins.className} text-lg font-extrabold text-[#26184B]`}
              >
                15+
              </p>
              <p className="text-[11px] font-medium text-[#6B6480] mt-0.5">
                Years of Legacy
              </p>
            </div>

            <div className="rounded-xl bg-white border border-[#EDE7F6] px-4 py-3.5 shadow-[0_4px_20px_rgba(38,24,75,0.04)]">
              <div className="flex items-center gap-1.5">
                <BookOpen
                  className="w-4 h-4 text-[#E8524A] shrink-0"
                  aria-hidden="true"
                />
                <p
                  className={`${poppins.className} text-lg font-extrabold text-[#26184B]`}
                >
                  CBSE
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#6B6480] mt-0.5">
                Affiliated Curriculum
              </p>
            </div>

            <div className="rounded-xl bg-white border border-[#EDE7F6] px-4 py-3.5 shadow-[0_4px_20px_rgba(38,24,75,0.04)]">
              <div className="flex items-center gap-1.5">
                <Award
                  className="w-4 h-4 text-[#E8524A] shrink-0"
                  aria-hidden="true"
                />
                <p
                  className={`${poppins.className} text-lg font-extrabold text-[#26184B]`}
                >
                  100%
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#6B6480] mt-0.5">
                Holistic Focus
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Link
              href="/news-event"
              className="inline-flex items-center gap-2 rounded-full bg-[#34235C] hover:bg-[#251748] text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-md shadow-[#34235C]/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565] focus-visible:ring-offset-2"
            >
              <span>Explore Highlights</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#26184B] hover:text-[#E8524A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565] rounded"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Column: Highlight Card Carousel */}
        <div className="lg:col-span-6">
          <HighlightsCarousel featured={featured} />
        </div>
      </div>

      {/* Bottom 4 Feature Cards straddling lavender-to-white seam */}
      <div className="relative mt-14 lg:mt-16 pb-8">
        <div
          className="absolute inset-x-0 bottom-0 h-[40%] bg-white"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURE_CARDS.map((card) => (
            <VideoCard
              key={card.title}
              title={card.title}
              desc={card.desc}
              link={card.link}
              icon={card.icon}
              iconBgClass={card.iconBgClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Video;
