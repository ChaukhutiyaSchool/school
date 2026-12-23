"use client";

import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { poppins } from "@/utils/font";

export type FeaturedItem = {
  id: string;
  newsHeading: string;
  newsImage: { url: string };
};

const HighlightsCarousel = ({ featured }: { featured: FeaturedItem[] }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    if (!api) return;

    const syncState = () => {
      setCurrent(api.selectedScrollSnap());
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

  const items = featured ?? [];
  const total = items.length;

  return (
    <div
      className="relative w-full max-w-[430px] mx-auto lg:ml-auto lg:mr-0 rounded-3xl bg-gradient-to-br from-[#F3EEFB] via-[#F9F4FB] to-[#FDF4F4] p-3.5 sm:p-4 border border-white/90 shadow-[0_24px_60px_rgba(38,24,75,0.09)]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Campus Highlights"
    >
      <Carousel
        setApi={setApi}
        opts={{ loop: total >= 3 }}
        className="w-full"
      >
        <CarouselContent>
          {items.length > 0 ? (
            items.map((item, index) => (
              <CarouselItem
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}`}
              >
                <article className="rounded-2xl bg-white border border-gray-100/90 shadow-[0_6px_24px_rgba(38,24,75,0.05)] overflow-hidden">
                  <div className="p-2.5 pb-0">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100">
                      <Image
                        src={item.newsImage?.url || "/assets/image/about c main.jpg"}
                        alt={item.newsHeading}
                        fill
                        sizes="(max-width: 768px) 90vw, 400px"
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="px-5 pt-4 pb-5 text-center">
                    <h3
                      className={`${poppins.className} text-sm sm:text-[15px] font-bold text-[#26184B] leading-snug line-clamp-2`}
                    >
                      {item.newsHeading}
                    </h3>
                    <Link
                      href={`/news-event/${item.id}`}
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#E8524A] hover:text-[#C93636] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565] rounded"
                    >
                      <span>More Details</span>
                      <span className="sr-only"> about {item.newsHeading}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </CarouselItem>
            ))
          ) : (
            <CarouselItem>
              <article className="rounded-2xl bg-white border border-gray-100/90 shadow-[0_6px_24px_rgba(38,24,75,0.05)] overflow-hidden">
                <div className="p-2.5 pb-0">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src="/assets/image/about c main.jpg"
                      alt="Beershiva Public School Chaukhutia Campus"
                      fill
                      sizes="(max-width: 768px) 90vw, 400px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="px-5 pt-4 pb-5 text-center">
                  <h3
                    className={`${poppins.className} text-sm sm:text-[15px] font-bold text-[#26184B] leading-snug`}
                  >
                    Celebrating Excellence at Beershiva Public School, Chaukhutia
                  </h3>
                  <Link
                    href="/news-event"
                    className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#E8524A] hover:text-[#C93636] transition-colors"
                  >
                    <span>More Details</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </CarouselItem>
          )}
        </CarouselContent>
      </Carousel>

      <div className="mt-3.5 px-2 flex items-center justify-between gap-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E87A3]">
          Campus Highlights
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => api?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Previous highlight"
            className="w-8 h-8 rounded-full bg-white border border-gray-200/80 shadow-sm inline-flex items-center justify-center text-[#26184B] hover:bg-[#34235C] hover:text-white hover:border-[#34235C] disabled:opacity-40 disabled:pointer-events-none transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => api?.scrollNext()}
            disabled={!canNext}
            aria-label="Next highlight"
            className="w-8 h-8 rounded-full bg-white border border-gray-200/80 shadow-sm inline-flex items-center justify-center text-[#26184B] hover:bg-[#34235C] hover:text-white hover:border-[#34235C] disabled:opacity-40 disabled:pointer-events-none transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B2565]"
          >
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {total > 0 ? `Highlight ${current + 1} of ${total}` : ""}
      </p>
    </div>
  );
};

export default HighlightsCarousel;
