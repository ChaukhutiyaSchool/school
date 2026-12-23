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
  title: "Beershiva Public  School Chaukhutia - Quality Education",
  description:
    " Beershiva Public School in Chaukhutia provides excellent education and holistic development. Join us for a bright future!",
  keywords:
    "Beershiva public school Chaukhutia, Elementary schools near me, Best school near me , Middle schools near me, Play school near me, Kindergarten, High schools near me, Primary schools near me, Gymnasium, Primary school, Secondary education, Best school in chaukhutia, Best school in ranikhet ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${latto.className} bg-white overflow-x-clip`}>
        <TopHeader />
        <Header />
        <Marque />
        {children}
        <Footer />
        <div className="bg-[#1C1138] border-t border-white/10 py-4 px-4">
          <div
            className={`${poppins.className} max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/75 font-medium`}
          >
            <p>@Copyright 2024 All Rights Reserved</p>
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
