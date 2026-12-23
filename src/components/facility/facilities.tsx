import Image from "next/image";
import React from "react";
import Heading2 from "../heading2";

const facilitiesData = [
  {
    title: "Library",
    description:
      "The school library at Beershiva Public School, Chaukhutia is well stocked with textbooks, reference books, storybooks, and age-appropriate reading material. Regular subscriptions to newspapers and periodicals help students build reading habits and stay informed beyond the classroom. With comfortable reading spaces and guidance from our staff, the library supports daily study, curiosity, and academic progress across every grade.",
    images: [
      "/assets/image/LIB. C.png",
      "/assets/image/libr 1 c.jpg",
      "/assets/image/lib 2 c.jpg",
    ],
  },
  {
    title: "Laboratory",
    description:
      "Our campus features well-equipped science laboratories that bring classroom theory to life. Students regularly perform guided practical experiments to observe concepts firsthand, develop analytical thinking, and build a strong foundation in scientific inquiry under teacher supervision.",
    images: [
      "/assets/image/LAB C.png",
      "/assets/image/lab 1.jpg",
      "/assets/image/lab 3.jpg",
    ],
  },
  {
    title: "Computer Lab",
    description:
      "The school provides a dedicated computer lab equipped for hands-on digital learning. Students gain practical exposure to essential computing skills, productivity tools, and age-appropriate programming concepts aligned with a regularly updated curriculum that prepares them for modern technology.",
    images: [
      "/assets/image/COMP C.png",
      "/assets/image/comp c1.jpg",
      "/assets/image/comp c2 (1).jpg",
    ],
  },
  {
    title: "School Bus Facility",
    description:
      "Beershiva Public School, Chaukhutia operates school transport covering convenient local routes and stops. Route updates can be requested through the school office subject to feasibility and student safety. Parents are requested to ensure students arrive at their designated stop 5 minutes before scheduled pickup and to coordinate authorised handover at drop-off points. Our transport staff follows school safety guidelines during every trip to help ensure a smooth and secure commute.",
    images: [
      "/assets/image/bus 2 r.jpg",
      "/assets/image/BUS C.png",
      "/assets/image/bus facility 2.jpg",
    ],
  },
  {
    title: "Music Room",
    description:
      "Our music room gives students a welcoming space to explore vocal and instrumental music. Equipped with keyboard and rhythm instruments, music stands, and practice space, the room supports regular music periods, cultural rehearsals, and school performances that nurture creativity, confidence, and teamwork.",
    images: [
      "/assets/image/MUSIC C.png",
      "/assets/image/music 1 c.jpg",
      "/assets/image/music 2 c.jpg",
    ],
  },
  {
    title: "Art Room",
    description:
      "At Beershiva Public School, Chaukhutia, the Art Room is a vibrant space where students express their imagination through drawing, painting, and craft. With guided practice across varied mediums, students strengthen observation skills, creativity, and fine motor coordination while building confidence in their artistic voice.",
    images: [
      "/assets/image/art 1 c.jpg",
      "/assets/image/art 2 c.jpg",
      "/assets/image/ART C.png",
    ],
  },
];

const Facilities = () => {
  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#F8F5FD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center rounded-full bg-[#FDF0F0] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#C93636]">
            Campus Infrastructure
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#26184B] tracking-tight">
            Our School Facilities
          </h1>
          <span className="block h-[3px] w-10 rounded-full bg-[#E8524A] mx-auto mt-3"></span>
          <p className="text-[#5C5570] text-sm sm:text-[15px] mt-4 leading-relaxed">
            Explore the modern facilities we offer to enhance the learning
            experience of our students
          </p>
        </div>

        <div className="space-y-10 lg:space-y-12">
          {facilitiesData.map((facility, index) => (
            <article
              key={index}
              className="bg-white rounded-3xl border border-[#EFEBF7] shadow-[0_18px_50px_rgba(38,24,75,0.06)] overflow-hidden p-5 sm:p-7 lg:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                <div
                  className={`lg:col-span-6 ${
                    index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-sm bg-[#FAF9FC]">
                    <Image
                      src={facility.images[0]}
                      alt={facility.title}
                      fill
                      sizes="(max-width: 1024px) 92vw, 500px"
                      className="object-cover transition-transform hover:scale-105 duration-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#FAF9FC]">
                      <Image
                        src={facility.images[1]}
                        alt={`${facility.title} view 2`}
                        fill
                        sizes="(max-width: 1024px) 45vw, 240px"
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#FAF9FC]">
                      <Image
                        src={facility.images[2]}
                        alt={`${facility.title} view 3`}
                        fill
                        sizes="(max-width: 1024px) 45vw, 240px"
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={`lg:col-span-6 flex justify-center flex-col ${
                    index % 2 === 0 ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="inline-flex w-fit items-center rounded-full bg-[#EFE9FA] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#3B2565] mb-3">
                    Facility 0{index + 1}
                  </span>
                  <Heading2 title={facility.title} />
                  <p className="mt-5 text-sm sm:text-[15px] leading-[1.8] text-[#5C5570]">
                    {facility.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
