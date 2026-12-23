import { server_query_function } from "@/lib/graphql";
import { gql } from "graphql-request";
import Image from "next/image";
import React from "react";

const page = async (props: {
  params: Promise<{
    id: string;
  }>;
}) => {
  const params = await props.params;
  const query = gql`
    query MyQuery {
  newsEvent(where: {id: "${params.id}"}) {
    newsHeading
    newsImage {
      url
    }
    newsDesc {
      html
    }
  }
}
  `;
  const response = await server_query_function(query);
  const { newsEvent } = response as {
    newsEvent: {
      newsHeading: string;
      newsDesc: {
        html: string;
      };
      newsImage: {
        url: string;
      };
    };
  };
  console.log(response);
  return (
    <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-3xl border border-[#EFEBF7] shadow-[0_18px_50px_rgba(38,24,75,0.06)] overflow-hidden">
          <div className="relative h-72 sm:h-96 w-full bg-[#FAF9FC]">
            <Image
              src={newsEvent.newsImage.url}
              alt={newsEvent.newsHeading}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="p-6 sm:p-8 lg:p-10">
            <span className="inline-flex items-center rounded-full bg-[#FDF0F0] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#C93636]">
              News &amp; Events
            </span>
            <h1 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#26184B] tracking-tight">
              {newsEvent.newsHeading}
            </h1>
            <div className="w-10 h-[3px] rounded-full bg-[#E8524A] mt-3 mb-6" />
            <div
              className="text-[#5C5570] text-sm sm:text-base leading-[1.85] space-y-4 [&>p]:mb-4"
              dangerouslySetInnerHTML={{ __html: newsEvent.newsDesc.html }}
            />
          </div>
        </article>
      </div>
    </section>
  );
};

export default page;
