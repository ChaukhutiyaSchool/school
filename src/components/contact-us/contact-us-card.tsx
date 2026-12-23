import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  PhoneCall,
  Twitter,
  Youtube,
} from "lucide-react";
import React from "react";
import ContactUsForm from "./contact-us-form";
import Link from "next/link";
import { poppins } from "@/utils/font";

const ContactUsCard = () => {
  return (
    <section className="bg-[#F8F5FD] py-14 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#EFEBF7] p-3 sm:p-4 lg:p-5 shadow-[0_20px_60px_rgba(38,24,75,0.08)] grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 bg-gradient-to-br from-[#3E2A6E] to-[#251748] text-white p-7 sm:p-9 rounded-2xl relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10">
              <span className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90">
                Get in Touch
              </span>
              <h2
                className={`${poppins.className} mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-balance`}
              >
                Contact Information
              </h2>
              <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                We are here for you. How can i help you ?
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <PhoneCall className="w-4 h-4 text-[#EB5757]" />
                  </div>
                  <p className="text-sm font-medium">+91 81269 67199</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#EB5757]" />
                  </div>
                  <p className="text-sm font-medium break-all">
                    beershivaschool2010@gmail.com
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#EB5757]" />
                  </div>
                  <p className="text-sm font-medium pt-2 leading-relaxed">
                    Chaukhutia Dist. Almora (Uttarakhand)
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex gap-3 mt-12">
              <div className="w-10 h-10 flex justify-center items-center border border-white/25 bg-white/10 rounded-full hover:bg-[#E8524A] transition-colors">
                <Twitter className="w-4 h-4" />
              </div>
              <Link
                href={
                  "https://www.instagram.com/beersheba_hld?igsh=NDB5eXVjNHFkYm8w"
                }
                className="w-10 h-10 flex justify-center items-center border border-white/25 bg-white/10 rounded-full hover:bg-[#E8524A] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </Link>
              <Link
                href={
                  "https://www.facebook.com/profile.php?id=100083542743919&mibextid=ZbWKwL"
                }
                className="w-10 h-10 flex justify-center items-center border border-white/25 bg-white/10 rounded-full hover:bg-[#E8524A] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </Link>
              <Link
                href={
                  "https://youtube.com/@beershebasr.sec.schoolhald5487?si=NgdB1efwKxqTI0Gp"
                }
                className="w-10 h-10 flex justify-center items-center border border-white/25 bg-white/10 rounded-full hover:bg-[#E8524A] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </Link>
            </div>

            <div
              className="bg-white/10 rounded-full absolute -bottom-14 -right-14 w-56 h-56 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="bg-white/5 rounded-full absolute bottom-20 right-20 w-28 h-28 pointer-events-none"
              aria-hidden="true"
            />
          </div>
          <div className="lg:col-span-3">
            <ContactUsForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUsCard;
