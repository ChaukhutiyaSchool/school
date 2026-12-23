import React from "react";
import Image from "next/image";
import { poppins } from "@/utils/font";
import { CheckCircle2, ShieldCheck, Target } from "lucide-react";

const MissionAndValues = () => {
  return (
    <section
      aria-labelledby="vision-values-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2
            id="vision-values-heading"
            className={`${poppins.className} text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight`}
          >
            Vision &amp; Our Values
          </h2>
          <div
            className="w-10 h-[3px] rounded-full bg-[#E8524A] mx-auto mt-2.5"
            aria-hidden="true"
          />
          <p className="mt-3 text-xs sm:text-sm text-[#6E6784] leading-relaxed">
            Nurturing the leaders of tomorrow through a balanced approach to
            academic excellence and moral character.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5">
          {/* Card 1: Our Core Values */}
          <article className="md:col-span-6 rounded-2xl bg-[#ECE6FA] border border-[#E5DDF7] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div
                className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#E8524A]"
                aria-hidden="true"
              >
                <ShieldCheck className="w-5 h-5" />
              </div>

              <h3
                className={`${poppins.className} mt-5 text-lg sm:text-xl font-bold text-[#26184B]`}
              >
                Our Core Values
              </h3>

              <p className="mt-2.5 text-[13px] sm:text-sm text-[#58506F] leading-relaxed">
                At Beershiva School, we are committed to fostering a nurturing
                and inclusive environment where every student can thrive.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#26184B] shadow-sm border border-[#E7E0F6]">
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#E8524A] shrink-0"
                  aria-hidden="true"
                />
                <span>Honesty &amp; Respect</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#26184B] shadow-sm border border-[#E7E0F6]">
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#E8524A] shrink-0"
                  aria-hidden="true"
                />
                <span>Excellence</span>
              </span>
            </div>
          </article>

          {/* Card 2: Our Vision Image */}
          <article className="md:col-span-3 relative min-h-[240px] sm:min-h-[260px] rounded-2xl overflow-hidden shadow-sm">
            <Image
              src="/assets/image/vision r.jpg"
              alt="Beershiva School campus courtyard representing our vision"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#130C24]/85 via-[#130C24]/20 to-transparent"
              aria-hidden="true"
            />
            <h3
              className={`${poppins.className} absolute bottom-4 left-4 text-sm sm:text-base font-extrabold uppercase tracking-wide text-white`}
            >
              Our Vision
            </h3>
          </article>

          {/* Card 3: Vision Details */}
          <article className="md:col-span-3 rounded-2xl bg-white border border-[#EFEBF7] p-6 shadow-[0_8px_30px_rgba(38,24,75,0.05)] flex flex-col">
            <div
              className="w-10 h-10 rounded-xl bg-[#FDF0F0] flex items-center justify-center text-[#E8524A]"
              aria-hidden="true"
            >
              <CheckCircle2 className="w-4 h-4" />
            </div>

            <h3
              className={`${poppins.className} mt-5 text-base font-bold text-[#26184B]`}
            >
              Vision Details
            </h3>

            <p className="mt-2 text-xs sm:text-[13px] text-[#6B6480] leading-relaxed">
              At Beershiva School, we are committed to fostering a nurturing
              environment.
            </p>
          </article>

          {/* Card 4: Our Mission Image */}
          <article className="md:col-span-5 relative min-h-[210px] sm:min-h-[230px] rounded-2xl overflow-hidden shadow-sm">
            <Image
              src="/assets/image/mission r.jpg"
              alt="Beershiva School students representing our mission"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#130C24]/85 via-[#130C24]/20 to-transparent"
              aria-hidden="true"
            />
            <h3
              className={`${poppins.className} absolute bottom-4 left-5 text-sm sm:text-base font-extrabold uppercase tracking-wide text-white`}
            >
              Our Mission
            </h3>
          </article>

          {/* Card 5: Deep Purple Mission Statement Card */}
          <article className="md:col-span-7 rounded-2xl bg-gradient-to-br from-[#3E2A6E] to-[#2C1C52] p-6 sm:p-8 text-white shadow-[0_14px_36px_rgba(38,24,75,0.16)] flex items-center">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
              <div
                className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Target className="w-5 h-5 text-white/90" />
              </div>

              <div>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed max-w-md">
                  Our mission is to provide a comprehensive education that
                  nurtures academic excellence, personal growth, and social
                  responsibility.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/95">
                    Holistic Growth
                  </span>
                  <span className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/95">
                    Innovation
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default MissionAndValues;
