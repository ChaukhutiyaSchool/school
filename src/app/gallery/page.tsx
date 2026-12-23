import Banner from "@/components/banner";
import Heading3 from "@/components/heading3";
import { server_query_function } from "@/lib/graphql";
import Image from "next/image";
import React from "react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const query = `
  query MyQuery {
  chaukhutiyaImageGalleries {
    imageGallery {
      imageCategoryName
      image {
        url
      }
    }
  }
}
`;

const page = async () => {
  const res = (await server_query_function(query)) as galleryType;

  const images = res.chaukhutiyaImageGalleries[0].imageGallery;
  // console.log("😒😒😒😒😒", images);

  return (
    <>
      <Banner
        title="Gallery"
        description="Beershiva - Chaukhutiya"
        source="/assets/image/gallery.jpg"
      />
      <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading3 title="Gallery" />

          <div className="mt-12 space-y-14">
            {images?.map((img, i) => (
              <div key={i}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-1.5 h-7 rounded-full bg-[#E8524A]" aria-hidden="true" />
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#26184B] tracking-tight">
                    {img.imageCategoryName}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {img.image?.map((uri, idx) => (
                    <div
                      key={idx}
                      className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-[#EFEBF7] shadow-[0_8px_28px_rgba(38,24,75,0.06)] hover:shadow-[0_18px_40px_rgba(38,24,75,0.14)] transition-all duration-300"
                    >
                      <Image
                        src={uri.url}
                        alt={`${img.imageCategoryName} ${idx + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
