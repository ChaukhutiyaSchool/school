import Banner from "@/components/banner";
import Heading3 from "@/components/heading3";
import { Button } from "@/components/ui/button";
import { server_query_function } from "@/lib/graphql";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface DisclosureItem {
  id: string;
  title: string[];
  url: string[];
}

interface DisclosureRowProps {
  title: string;
  url: string;
  index: number;
}

const DISCLOSURE_QUERY = `
 query MyQuery {
  disclosures {
    id
    title
    url
  }
}
`;

const DisclosureRow = ({ title, url, index }: DisclosureRowProps) => (
  <tr key={index} className="hover:bg-[#FAF9FC] transition-colors">
    <td className="text-sm sm:text-base font-semibold text-[#26184B] py-4 px-6">
      {title}
    </td>
    <td className="py-4 px-6 w-44">
      <div className="flex justify-end items-center">
        <Link
          href={url.startsWith("http") ? url : `https://${url}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className="rounded-full bg-[#34235C] hover:bg-[#251748] text-white text-xs font-semibold px-5">
            View Details
          </Button>
        </Link>
      </div>
    </td>
  </tr>
);

const page = async () => {
  try {
    const response = await server_query_function(DISCLOSURE_QUERY);
    //@ts-expect-error
    const disclosures = response.disclosures as DisclosureItem[];

    if (!disclosures?.length) {
      return (
        <>
          <Banner
            source="/assets/image/aboutImage.jpg"
            title="Disclosure"
            description="Beersheba - Chaukhutiya"
          />
          <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <Heading3 title="Mandatory Disclosure" />
              <div className="mt-10 rounded-2xl bg-white border border-[#EFEBF7] p-10 text-center text-[#5C5570]">
                No disclosure documents available.
              </div>
            </div>
          </section>
        </>
      );
    }

    return (
      <>
        <Banner
          source="/assets/image/aboutImage.jpg"
          title="Disclosure"
          description="Beersheba - Chaukhutiya"
        />

        <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Heading3 title="Mandatory Disclosure" />
            <div className="mt-10 overflow-x-auto rounded-2xl bg-white border border-[#EFEBF7] shadow-[0_14px_36px_rgba(38,24,75,0.06)]">
              <table className="w-full min-w-[520px]">
                <thead>
                  <tr className="bg-gradient-to-r from-[#34235C] to-[#251748] text-white text-left">
                    <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider">
                      Document Title
                    </th>
                    <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEBF7]">
                  {disclosures.map((disclosure) =>
                    disclosure.title.map((title, index) => (
                      <DisclosureRow
                        key={`${disclosure.id}-${index}`}
                        title={title}
                        url={disclosure.url[index]}
                        index={index}
                      />
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </>
    );
  } catch (error) {
    console.error("Error fetching disclosure data:", error);
    return (
      <>
        <Banner
          source="/assets/image/aboutImage.jpg"
          title="Disclosure"
          description="Beersheba - Chaukhutiya"
        />
        <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Heading3 title="Mandatory Disclosure" />
            <div className="mt-10 rounded-2xl bg-white border border-[#F2C6C4] p-10 text-center text-[#C93636] font-medium">
              Error loading disclosure documents.
            </div>
          </div>
        </section>
      </>
    );
  }
};

export default page;
