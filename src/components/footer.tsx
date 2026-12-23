import { poppins } from "@/utils/font";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white text-[#5C5570] border-t border-[#EFEBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 grid gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand Column */}
        <div className="lg:col-span-4">
          <Link href={"/"} className="inline-block rounded-xl">
            <Image
              src="/assets/image/logo-1.jpg"
              alt="Beershiva School Chaukhutia"
              width={260}
              height={70}
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 text-xs sm:text-[13px] text-[#5C5570] leading-relaxed max-w-sm">
            Beershiva Public School, Chaukhutia — Empowering minds and inspiring
            futures through academic excellence and holistic development.
          </p>

          <ul className="mt-5 flex gap-2.5 items-center">
            <li>
              <Link
                href={
                  "https://www.instagram.com/_beershiva_chaukhutia?igsh=MWRvNmpwM2JyMnpjag=="
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#F3EFFB] hover:bg-[#E8524A] border border-[#E5DDF7] hover:border-[#E8524A] flex items-center justify-center text-[#34235C] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </Link>
            </li>
            <li>
              <Link
                href={
                  "https://www.facebook.com/profile.php?id=100087115075148&mibextid=ZbWKwL"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#F3EFFB] hover:bg-[#E8524A] border border-[#E5DDF7] hover:border-[#E8524A] flex items-center justify-center text-[#34235C] hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </Link>
            </li>
            <li>
              <Link
                href={"https://www.youtube.com/@BeershivaChaukhutia"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-[#F3EFFB] hover:bg-[#E8524A] border border-[#E5DDF7] hover:border-[#E8524A] flex items-center justify-center text-[#34235C] hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Links */}
        <div className="lg:col-span-2">
          <p
            className={`${poppins.className} text-sm font-bold uppercase tracking-wider text-[#26184B]`}
          >
            Links
          </p>
          <div className="w-8 h-[2px] rounded-full bg-[#E8524A] mt-2 mb-5" />
          <ul className="flex flex-col gap-2.5 text-sm text-[#5C5570]">
            <li>
              <Link href={"/"} className="hover:text-[#C93636] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                href={"/about"}
                className="hover:text-[#C93636] transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href={"/facility"}
                className="hover:text-[#C93636] transition-colors"
              >
                List of Facilities
              </Link>
            </li>
            <li>
              <Link
                href={"/gallery"}
                className="hover:text-[#C93636] transition-colors"
              >
                Gallery
              </Link>
            </li>
            <li>
              <Link
                href={"/contact-us"}
                className="hover:text-[#C93636] transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <p
            className={`${poppins.className} text-sm font-bold uppercase tracking-wider text-[#26184B]`}
          >
            Quick Links
          </p>
          <div className="w-8 h-[2px] rounded-full bg-[#E8524A] mt-2 mb-5" />
          <ul className="flex flex-col gap-2.5 text-sm text-[#5C5570]">
            <li>
              <Link
                href={"/image-gallery"}
                className="hover:text-[#C93636] transition-colors"
              >
                Photo Gallery
              </Link>
            </li>
            <li>
              <Link
                href={"/news-event"}
                className="hover:text-[#C93636] transition-colors"
              >
                News Event
              </Link>
            </li>
            <li>
              <Link
                href={"/message"}
                className="hover:text-[#C93636] transition-colors"
              >
                Messages
              </Link>
            </li>
            <li>
              <Link
                href={"/disclosure"}
                className="hover:text-[#C93636] transition-colors"
              >
                Disclosure
              </Link>
            </li>
            <li>
              <Link
                href={"/contact-us"}
                className="hover:text-[#C93636] transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div className="lg:col-span-4">
          <p
            className={`${poppins.className} text-sm font-bold uppercase tracking-wider text-[#26184B]`}
          >
            Contact Us
          </p>
          <div className="w-8 h-[2px] rounded-full bg-[#E8524A] mt-2 mb-5" />
          <ul className="flex flex-col gap-3.5 text-sm text-[#5C5570]">
            <li className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-lg bg-[#FDF0F0] border border-[#F2C6C4] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-[#E8524A]" />
              </span>
              <p className="pt-1 leading-relaxed">
                Chaukhutia Dist. Almora (Uttarakhand)
              </p>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-[#FDF0F0] border border-[#F2C6C4] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-[#E8524A]" />
              </span>
              <a
                href="tel:+918126967199"
                className="hover:text-[#C93636] transition-colors"
              >
                +91 81269 67199
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-[#FDF0F0] border border-[#F2C6C4] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-[#E8524A]" />
              </span>
              <a
                href="mailto:beershivaschool2010@gmail.com"
                className="hover:text-[#C93636] transition-colors break-all"
              >
                beershivaschool2010@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
