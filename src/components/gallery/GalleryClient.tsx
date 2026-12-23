"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ListRestart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ImageGallery {
  heading: string;
  id: string;
  banner: {
    url: string;
  };
}

interface GalleryClientProps {
  initialImages: ImageGallery[];
}

const GalleryClient = ({ initialImages }: GalleryClientProps) => {
  const [filteredImages, setFilteredImages] =
    useState<ImageGallery[]>(initialImages);

  const resetFilter = () => {
    setFilteredImages(initialImages);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    if (!searchTerm) {
      resetFilter();
      return;
    }
    const searchResults = initialImages.filter((item) => {
      const heading = item.heading.toLowerCase();
      return (
        heading.includes(searchTerm) ||
        heading.startsWith(searchTerm) ||
        heading.split(" ").some((word) => word === searchTerm)
      );
    });
    setFilteredImages(searchResults);
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 mb-10 rounded-2xl bg-white border border-[#EFEBF7] p-4 shadow-[0_8px_28px_rgba(38,24,75,0.05)]">
        <Input
          type="text"
          placeholder="Search from here..."
          className="w-full h-11 rounded-xl border-[#E5DDF7] focus-visible:ring-[#3B2565]"
          onChange={handleSearch}
        />
        <Button
          onClick={resetFilter}
          className="h-11 rounded-full bg-[#34235C] hover:bg-[#251748] text-white font-semibold px-6 shrink-0"
        >
          Reset Filter <ListRestart size={18} className="ml-2" />
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[...filteredImages].reverse().map((item) => (
          <Link href={`/image-gallery/${item?.id}`} key={item?.id} className="group">
            <article className="h-full bg-white rounded-2xl border border-[#EFEBF7] shadow-[0_8px_28px_rgba(38,24,75,0.06)] overflow-hidden hover:shadow-[0_18px_40px_rgba(38,24,75,0.14)] hover:-translate-y-0.5 transition-all duration-300">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF9FC]">
                <Image
                  src={item?.banner.url}
                  alt={item?.heading}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h2 className="text-base font-bold text-[#26184B] group-hover:text-[#C93636] transition-colors line-clamp-2">
                  {item?.heading}
                </h2>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </>
  );
};

export default GalleryClient;
