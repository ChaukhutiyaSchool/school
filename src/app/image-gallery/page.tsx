import GalleryClient from "@/components/gallery/GalleryClient";
import { server_query_function } from "@/lib/graphql";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface ImageGallery {
  heading: string;
  id: string;
  banner: {
    url: string;
  };
}

interface QueryResponse {
  imageGalleries: ImageGallery[];
}

const Page = async () => {
  const query = `query MyQuery {
  imageGalleries (first: 100) {
    heading
    id
    banner {
      url
    }
  }
}`;

  // Fetch data on the server
  const result = (await server_query_function(query)) as QueryResponse;
  const images = result.imageGalleries;

  return (
    <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20 min-h-[60vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <GalleryClient initialImages={images} />
      </div>
    </section>
  );
};

export default Page;
