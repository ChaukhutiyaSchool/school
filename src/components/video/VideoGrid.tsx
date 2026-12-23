"use client";

import React, { useEffect, useState } from "react";
import VideoPlayer from "./VideoPlayer";

interface VideoGridProps {
  videos: string[];
}

const VideoGrid = ({ videos }: VideoGridProps) => {
  const [dimensions, setDimensions] = useState({ width: 400, height: 220 });

  useEffect(() => {
    // Set initial dimensions
    updateDimensions();

    // Add window resize event listener
    window.addEventListener("resize", updateDimensions);

    // Clean up event listener
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const updateDimensions = () => {
    const width = window.innerWidth;
    if (width >= 1024) {
      setDimensions({ width: 400, height: 220 });
    } else if (width >= 768) {
      setDimensions({ width: 400, height: 200 });
    } else {
      setDimensions({ width: 320, height: 180 });
    }
  };

  return (
    <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20 min-h-[60vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-flex items-center rounded-full bg-[#FDF0F0] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#C93636]">
            Media
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight">
            Video Gallery
          </h1>
          <div className="w-10 h-[3px] rounded-full bg-[#E8524A] mx-auto mt-2.5" />
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {videos?.map((url, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden bg-white border border-[#EFEBF7] shadow-[0_8px_28px_rgba(38,24,75,0.06)] p-2"
            >
              <VideoPlayer
                url={url}
                width={dimensions.width}
                height={dimensions.height}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGrid;
