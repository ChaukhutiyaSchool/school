"use client";

import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import { client_query_function } from "@/lib/graphql";
import { poppins } from "@/utils/font";
import { ArrowLeft, ArrowRight } from "lucide-react";

type HomeToppersResponse = {
  homes?: Array<{
    toppers?: TopperType[];
    classXTopperHeading?: string;
    classXTopperDesc?: string;
    classXiiTopperHeading?: string;
    classXiiTopperDesc?: string;
  }>;
};

type ResultRowProps = {
  badgeText: string;
  heading: string;
  description: string;
  classLabel: string;
  headerBgClass: string;
  items: TopperDetailsType[];
  reverse?: boolean;
};

const TOPPERS_QUERY = `
  query MyQuery {
    homes {
      toppers {
        class
        id
        topperDetails {
          id
          name
          percentage
          subject
          topperImage {
            url
          }
        }
      }
      classXTopperHeading
      classXTopperDesc
      classXiiTopperHeading
      classXiiTopperDesc
    }
  }
`;

const ResultRow = ({
  badgeText,
  heading,
  description,
  classLabel,
  headerBgClass,
  items,
  reverse = false,
}: ResultRowProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    if (!api) return;

    const syncState = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };

    syncState();
    api.on("select", syncState);
    api.on("reInit", syncState);

    return () => {
      api.off("select", syncState);
      api.off("reInit", syncState);
    };
  }, [api]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Carousel Column */}
      <div
        className={`lg:col-span-6 relative px-3 sm:px-5 ${
          reverse ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <Carousel
          setApi={setApi}
          opts={{ align: "start", loop: items.length > 2 }}
          aria-label={`${badgeText} carousel`}
          className="w-full"
        >
          <CarouselContent className="-ml-3 sm:-ml-4">
            {items.length > 0 ? (
              items.map((student, index) => (
                <CarouselItem
                  key={student.id}
                  aria-label={`${index + 1} of ${items.length}`}
                  className="pl-3 sm:pl-4 basis-1/2"
                >
                  <article className="rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(38,24,75,0.12)] bg-gradient-to-b from-[#96D9EE] via-[#7DC8E3] to-[#34235C]">
                    <div
                      className={`${headerBgClass} px-3.5 py-2.5 flex items-center justify-between gap-2 text-white`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-white/90 truncate">
                        {student.subject || classLabel}
                      </span>
                      <span
                        className={`${poppins.className} text-sm sm:text-base font-extrabold shrink-0`}
                      >
                        {student.percentage}%
                      </span>
                    </div>

                    <div className="relative aspect-[3/3.4] w-full overflow-hidden">
                      <Image
                        src={
                          student.topperImage?.url ||
                          "/assets/image/topper1.png"
                        }
                        alt={`${student.name} - ${student.percentage}%`}
                        fill
                        sizes="(max-width: 640px) 45vw, 240px"
                        className="object-cover object-top"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#26184B] via-[#26184B]/85 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-3 left-3.5 right-3.5">
                        <p
                          className={`${poppins.className} text-xs sm:text-sm font-bold text-white leading-tight truncate`}
                        >
                          {student.name}
                        </p>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-white/75 mt-0.5">
                          {classLabel}
                        </p>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))
            ) : (
              <CarouselItem className="pl-3 sm:pl-4 basis-full">
                <div className="rounded-2xl border border-[#EFEBF7] bg-[#FAF9FC] p-10 text-center text-xs text-[#6E6784]">
                  Loading toppers...
                </div>
              </CarouselItem>
            )}
          </CarouselContent>
        </Carousel>

        {items.length > 0 && (
          <>
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              disabled={!canPrev}
              aria-label={`Previous ${classLabel} achiever`}
              className="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center text-[#26184B] hover:bg-[#34235C] hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 z-10 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              disabled={!canNext}
              aria-label={`Next ${classLabel} achiever`}
              className="w-8 h-8 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center text-[#26184B] hover:bg-[#34235C] hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 z-10 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565]"
            >
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Text Column */}
      <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
        <span className="inline-flex items-center rounded-full bg-[#FDF0F0] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#C93636]">
          {badgeText}
        </span>

        <h3
          className={`${poppins.className} mt-4 text-2xl sm:text-3xl font-extrabold text-[#26184B] tracking-tight`}
        >
          {heading}
        </h3>

        <p className="mt-4 text-[13px] sm:text-sm text-[#5C5570] leading-[1.75]">
          {description}
        </p>
      </div>
    </div>
  );
};

const ToppersResult = () => {
  const [topper, setTopper] = useState<TopperType>();
  const [otherTopper, setOtherTopper] = useState<TopperType>();
  const [classXTopperHeading, setClassXTopperHeading] = useState<string>("");
  const [classXTopperDesc, setClassXTopperDesc] = useState<string>("");
  const [classXiiTopperHeading, setClassXiiTopperHeading] =
    useState<string>("");
  const [classXiiTopperDesc, setClassXiiTopperDesc] = useState<string>("");

  useEffect(() => {
    let active = true;

    async function loadToppers() {
      try {
        const response = (await client_query_function(
          TOPPERS_QUERY
        )) as HomeToppersResponse;
        const home = response?.homes?.[0];
        if (!active || !home) return;

        setTopper(home.toppers?.[0]);
        setOtherTopper(home.toppers?.[1]);
        setClassXTopperHeading(home.classXTopperHeading ?? "");
        setClassXTopperDesc(home.classXTopperDesc ?? "");
        setClassXiiTopperHeading(home.classXiiTopperHeading ?? "");
        setClassXiiTopperDesc(home.classXiiTopperDesc ?? "");
      } catch (err) {
        console.error("Error fetching toppers:", err);
      }
    }

    loadToppers();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      aria-labelledby="outstanding-results-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto">
          <h2
            id="outstanding-results-heading"
            className={`${poppins.className} text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight`}
          >
            Our Outstanding Results
          </h2>
          <div
            className="w-10 h-[3px] rounded-full bg-[#E8524A] mx-auto mt-2.5"
            aria-hidden="true"
          />
          <p className="mt-3 text-xs sm:text-sm italic text-[#6E6784]">
            &ldquo;Excellence is not a destination, it&apos;s a continuous
            journey.&rdquo;
          </p>
        </div>

        {/* Rows */}
        <div className="mt-12 space-y-16 lg:space-y-20">
          <ResultRow
            badgeText="Class X Achievements"
            heading={classXTopperHeading || "Performance in grade X."}
            description={
              classXTopperDesc ||
              "At Beershiva School, our Class X program is designed to provide a caring and focused academic environment. With a strong emphasis on conceptual clarity and continuous mentoring, our students display exemplary performance in board examinations."
            }
            classLabel="Class X"
            headerBgClass="bg-[#34235C]"
            items={topper?.topperDetails ?? []}
          />

          <ResultRow
            badgeText="Class XII Achievements"
            heading={classXiiTopperHeading || "Performance in grade XII."}
            description={
              classXiiTopperDesc ||
              "At Beershiva School, our Class XII program is tailored to provide a supportive and enriching environment that meets the academic needs of senior students, preparing them for board examinations, higher education, and beyond."
            }
            classLabel="Class XII"
            headerBgClass="bg-[#EA4D45]"
            items={otherTopper?.topperDetails ?? []}
            reverse
          />
        </div>
      </div>
    </section>
  );
};

export default ToppersResult;
