import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { poppins } from "@/utils/font";

type EventsProps = {
  blogs: Blog[];
  events: SchoolEvent[];
};

const Events = ({ blogs, events }: EventsProps) => {
  return (
    <section
      aria-labelledby="news-events-heading"
      className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20 border-y border-[#ECE6FA]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* News & Events Carousel */}
        <div className="lg:col-span-7">
          <div className="mb-8">
            <span className="inline-flex items-center rounded-full bg-[#FDF0F0] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#C93636]">
              Latest Updates
            </span>
            <h2
              id="news-events-heading"
              className={`${poppins.className} mt-3 text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight`}
            >
              News &amp; Events
            </h2>
            <div
              className="w-10 h-[3px] rounded-full bg-[#E8524A] mt-2.5"
              aria-hidden="true"
            />
          </div>

          <div className="relative px-2 sm:px-0">
            <Carousel
              opts={{ align: "start", loop: blogs.length > 1 }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {blogs.map((blog) => (
                  <CarouselItem
                    className="pl-4 basis-full sm:basis-1/2"
                    key={blog?.id}
                  >
                    <article className="h-full rounded-2xl bg-white border border-[#EFEBF7] overflow-hidden shadow-[0_8px_28px_rgba(38,24,75,0.06)] hover:shadow-[0_18px_40px_rgba(38,24,75,0.12)] transition-all duration-300 flex flex-col">
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAF9FC]">
                        <Image
                          src={blog?.mainImage?.url}
                          alt={blog?.title || "events"}
                          fill
                          sizes="(max-width: 640px) 100vw, 300px"
                          className="object-cover"
                        />
                      </div>

                      <div className="p-5 flex flex-col flex-1">
                        <Link href={`/blog/${blog?.slug}`}>
                          <h3
                            className={`${poppins.className} text-[#26184B] hover:text-[#C93636] text-base font-bold tracking-tight leading-snug line-clamp-2 transition-colors`}
                          >
                            {blog?.title}
                          </h3>
                        </Link>

                        <p className="mt-2 text-xs sm:text-[13px] text-[#5C5570] leading-relaxed line-clamp-3 flex-1">
                          {blog?.shortDesc}
                        </p>

                        <Link
                          href={`/blog/${blog?.slug}`}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#34235C] hover:text-[#E8524A] transition-colors"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex items-center gap-2 mt-5 justify-end">
                <CarouselPrevious className="static translate-y-0 w-9 h-9 rounded-full bg-white border border-[#E5DDF7] text-[#26184B] hover:bg-[#34235C] hover:text-white shadow-sm" />
                <CarouselNext className="static translate-y-0 w-9 h-9 rounded-full bg-white border border-[#E5DDF7] text-[#26184B] hover:bg-[#34235C] hover:text-white shadow-sm" />
              </div>
            </Carousel>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="lg:col-span-5">
          <div className="mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE9FA] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#3B2565]">
              <CalendarDays className="w-3.5 h-3.5 text-[#E8524A]" aria-hidden="true" />
              <span>School Calendar</span>
            </span>
            <h2
              className={`${poppins.className} mt-3 text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight`}
            >
              Upcoming Events
            </h2>
            <div
              className="w-10 h-[3px] rounded-full bg-[#E8524A] mt-2.5"
              aria-hidden="true"
            />
          </div>

          <div className="rounded-3xl bg-white border border-[#EFEBF7] shadow-[0_14px_36px_rgba(38,24,75,0.08)] p-4 sm:p-5 h-[360px] overflow-y-auto">
            {events?.length > 0 ? (
              <div className="space-y-3">
                {events.map((event) => (
                  <div
                    key={event?.id}
                    className="flex items-center gap-4 rounded-2xl border border-[#EFEBF7] bg-[#FAF9FC] hover:bg-[#F3EFFB] p-3 transition-colors"
                  >
                    <div className="bg-gradient-to-br from-[#3E2A6E] to-[#2C1C52] text-white min-w-[74px] py-2.5 px-3 text-center rounded-xl shadow-sm shrink-0">
                      <span
                        className={`${poppins.className} text-sm font-extrabold block leading-tight`}
                      >
                        {event?.day}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`${poppins.className} text-[#26184B] text-sm sm:text-[15px] font-bold leading-snug`}
                      >
                        {event?.eventName}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-[#6E6784]">
                No upcoming events
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
