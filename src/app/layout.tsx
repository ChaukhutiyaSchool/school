import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import { latto, poppins } from "@/utils/font";
import TopHeader from "@/components/top-header";
import Marque from "@/components/marque";
import Footer from "@/components/footer";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.beershivachaukhutia.in"),
  title: "Beershiva Public School Chaukhutia | CBSE School in Almora",
  description:
    "Explore Beershiva Public School, Chaukhutia (Chakhutia), Almora: academics, campus facilities, school activities and admission enquiries.",
  keywords: [
    "Beershiva Public School Chaukhutia",
    "CBSE school in Chaukhutia",
    "CBSE school in Chakhutia Almora",
    "Best school in Chaukhutia Uttarakhand",
    "English medium school in Chaukhutia",
    "Primary middle and secondary school in Chaukhutia",
    "School admission in Chaukhutia 2027-28",
    "School with computer lab and transport facility in Chaukhutia",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Beershiva Public School Chaukhutia | CBSE School in Almora",
    description:
      "Explore Beershiva Public School, Chaukhutia (Chakhutia), Almora: academics, campus facilities, school activities and admission enquiries.",
    url: "https://www.beershivachaukhutia.in",
    siteName: "Beershiva Public School, Chaukhutia",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const SCHOOL_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "School",
  name: "Beershiva Public School, Chaukhutia",
  alternateName: "Beershiva Public School Chakhutia",
  url: "https://www.beershivachaukhutia.in",
  telephone: "+91-81269-67199",
  email: "beershivaschool2010@gmail.com",
  foundingDate: "2010-02-04",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Village Chinoni, Chaukhutia",
    addressLocality: "Chaukhutia",
    addressRegion: "Uttarakhand",
    postalCode: "263601",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/_beershiva_chaukhutia",
    "https://www.facebook.com/profile.php?id=100087115075148",
    "https://www.youtube.com/@BeershivaChaukhutia",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${latto.className} bg-white overflow-x-clip`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHOOL_JSON_LD) }}
        />
        <TopHeader />
        <Header />
        <Marque />
        {children}
        <Footer />
        <div className="bg-[#1C1138] border-t border-white/10 py-4 px-4">
          <div
            className={`${poppins.className} max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/75 font-medium`}
          >
            <p>© 2026 Beershiva Public School, Chaukhutia. All Rights Reserved.</p>
            <p>
              <Link
                href={"https://preettech.com/"}
                className="hover:text-white transition-colors"
              >
                Developed by Preet Tech
              </Link>
            </p>
          </div>
        </div>
      </body>
    </html>
  );
}
