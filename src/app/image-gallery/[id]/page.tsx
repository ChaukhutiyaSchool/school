import { server_query_function } from "@/lib/graphql";
import { gql } from "graphql-request";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const Page = async (props: { params: Promise<{ id: string }> }) => {
  const { id } = await props.params;
  const query = gql`
  query MyQuery {
  imageGallery(where: {id: "${id}"}) {
    heading
    banner {
      url
    }
    images {
      url
    }
  }
}
  `;
  const { imageGallery } = (await server_query_function(query)) as {
    imageGallery: {
      heading: string;
      banner: {
        url: string;
      };
      images: Array<{
        url: string;
      }>;
    };
  };
  return (
    <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#EFEBF7] shadow-[0_18px_50px_rgba(38,24,75,0.06)] overflow-hidden">
          <div className="relative h-72 sm:h-96 bg-[#FAF9FC]">
            <Image
              src={imageGallery?.banner?.url}
              alt={imageGallery?.heading}
              fill
              sizes="100vw"
              className="object-contain p-4"
            />
          </div>
          <div className="p-6 sm:p-8 lg:p-10">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#26184B] tracking-tight">
              {imageGallery?.heading}
            </h1>
            <div className="w-10 h-[3px] rounded-full bg-[#E8524A] mt-3 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {imageGallery?.images.map((image, index) => (
                <Link
                  key={index}
                  href={image.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="relative aspect-[4/3] group overflow-hidden rounded-2xl border border-[#EFEBF7] bg-[#FAF9FC]">
                    <Image
                      src={image.url}
                      alt={`Gallery image ${index + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#251748]/0 group-hover:bg-[#251748]/20 transition-colors duration-300" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page;
