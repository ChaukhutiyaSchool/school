"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { server_query_function } from "@/lib/graphql";
import { ListRestart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [filteredNews, setFilteredNews] = useState<NewsEvent[]>([]);
  const query = `query MyQuery {
  newsEvents (first: 100) {
    newsImage {
      url
    }
    newsHeading
    id
  }
}`;

  interface NewsEvent {
    newsImage: {
      url: string;
    };
    newsHeading: string;
    id: string;
  }

  interface VideoResponse {
    newsEvents: NewsEvent[];
  }

  useEffect(() => {
    news();
  }, []);

  async function news() {
    const result = (await server_query_function(query)) as VideoResponse;
    setFilteredNews(result.newsEvents);
  }

  console.log(news);

  return (
    <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20 min-h-[60vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row gap-3 mb-10 rounded-2xl bg-white border border-[#EFEBF7] p-4 shadow-[0_8px_28px_rgba(38,24,75,0.05)]">
          <Input
            type="text"
            placeholder="Search from here..."
            className="w-full h-11 rounded-xl border-[#E5DDF7] focus-visible:ring-[#3B2565]"
            onChange={(e) => {
              const searchTerm = e.target.value.toLowerCase().trim();
              if (!searchTerm) {
                news();
                return;
              }
              const searchResults = filteredNews.filter((item) => {
                const heading = item.newsHeading.toLowerCase();
                return (
                  heading.includes(searchTerm) ||
                  heading.startsWith(searchTerm) ||
                  heading.split(" ").some((word) => word === searchTerm)
                );
              });
              setFilteredNews(searchResults);
            }}
          />
          <Button
            onClick={() => news()}
            className="h-11 rounded-full bg-[#34235C] hover:bg-[#251748] text-white font-semibold px-6 shrink-0"
          >
            Reset Filter <ListRestart size={18} className="ml-2" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[...filteredNews].reverse().map((item) => (
            <Link href={`/news-event/${item?.id}`} key={item?.id} className="group">
              <article className="h-full bg-white rounded-2xl border border-[#EFEBF7] shadow-[0_8px_28px_rgba(38,24,75,0.06)] overflow-hidden hover:shadow-[0_18px_40px_rgba(38,24,75,0.14)] hover:-translate-y-0.5 transition-all duration-300">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF9FC]">
                  <Image
                    src={item?.newsImage.url}
                    alt={item?.newsHeading}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-base font-bold text-[#26184B] group-hover:text-[#C93636] transition-colors line-clamp-2">
                    {item?.newsHeading}
                  </h2>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page;
