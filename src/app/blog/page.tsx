import Banner from "@/components/banner";
import { server_query_function } from "@/lib/graphql";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export const dynamic = "force-dynamic";

const page = async () => {
  const query = `
     query MyQuery {
      chaukhutiyaBlogs(first: 100) {
        id
        mainImage {
          url
        }
        title
        slug
        shortDesc
      }
    }
    
    `;

  const response = (await server_query_function(query)) as BlogType;

  return (
    <>
      <Banner
        title="Blogs"
        description="Beershiva - Chaukhutiya"
        source="/assets/image/aboutImage.jpg"
      />

      <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {response?.chaukhutiyaBlogs.map((blog) => (
            <article
              key={blog?.id}
              className="bg-white rounded-2xl border border-[#EFEBF7] shadow-[0_8px_28px_rgba(38,24,75,0.06)] overflow-hidden hover:shadow-[0_18px_40px_rgba(38,24,75,0.12)] transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAF9FC]">
                <Image
                  src={blog?.mainImage?.url}
                  alt={blog?.title || "events"}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <Link href={`/blog/${blog?.slug}`}>
                  <h3 className="text-[#26184B] hover:text-[#C93636] text-lg font-bold tracking-tight leading-snug line-clamp-2 transition-colors">
                    {blog?.title}
                  </h3>
                </Link>

                <p className="mt-2.5 text-sm text-[#5C5570] leading-relaxed line-clamp-3 flex-1">
                  {blog?.shortDesc}
                </p>

                <Link
                  href={`/blog/${blog?.slug}`}
                  className="mt-4 inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#34235C] hover:text-[#E8524A] transition-colors"
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default page;
