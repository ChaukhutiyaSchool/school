import Image from "next/image";
import React from "react";
import Heading2 from "../heading2";

const facilitiesData = [
  {
    title: "Library",
    description:
      "The library is well stocked with books. Additionally, the subscription to newspapers and journals enhances students' knowledge, and the regular purchase of new books keeps the collection current. A diverse collection, including digital resources, would further enrich the learning experience. Comfortable reading spaces, knowledgeable library staff, and collaboration with teachers are crucial elements for fostering a positive environment. Implementing information literacy programs, organizing library events, and considering extended hours are also commendable practices that contribute to a thriving and dynamic library setting. Overall, your commitment to maintaining an engaging library bodes well for promoting a love of reading and supporting academic pursuits within the school community.",
    images: [
      "/assets/image/LIB. C.png",
      "/assets/image/libr 1 c.jpg",
      "/assets/image/lib 2 c.jpg",
    ],
  },
  {
    title: "Laboratory",
    description:
      "The school boasts well-equipped science laboratories, integral to the curriculum's scientific components. These laboratories are extensively utilized to support hands-on learning experiences, employing practical experiments whenever feasible to enrich students' understanding of scientific concepts.",
    images: [
      "/assets/image/LAB C.png",
      "/assets/image/lab 1.jpg",
      "/assets/image/lab 3.jpg",
    ],
  },
  {
    title: "Computer Lab",
    description:
      "The school features a spacious and well-equipped computer lab, complemented by a dedicated computer lecture room. Students benefit from ample hands-on experience with computers, recognizing the contemporary demand for technological proficiency. To meet this demand, the lab is equipped with the latest hardware and software. Furthermore, the program's syllabus is regularly updated to align with current technological advancements, ensuring students are well-prepared for the evolving landscape of technology.",
    images: [
      "/assets/image/COMP C.png",
      "/assets/image/comp c1.jpg",
      "/assets/image/comp c2 (1).jpg",
    ],
  },
  {
    title: "School Bus Facility",
    description:
      "The bus routes and stops will be decided keeping in mind convenience to as many as possible. The change in bus route can be done on request of the parents, provided it does not cause any inconvenience to anybody else. The student should arrive at the stop 5 minutes prior to the arrival time of the bus. Buses will not wait for the latecomers.The safety of the student till he/she boards the bus is totally parent's responsibility.",
    images: [
      "/assets/image/bus 2 r.jpg",
      "/assets/image/BUS C.png",
      "/assets/image/bus facility 2.jpg",
    ],
  },
  {
    title: "Music Room",
    description:
      "Acoustic Considerations: Proper acoustic treatment to minimize sound reflections and create an environment that enhances the quality of music production. Instruments: A variety of musical instruments based on the needs of the music program, such as pianos, guitars, drums, string instruments, and wind instruments. Music Stands: Adjustable and sturdy music stands for holding sheet music during practice and performances. Piano/Keyboard: An acoustic piano or electronic keyboard for accompaniment and practice.",
    images: [
      "/assets/image/MUSIC C.png",
      "/assets/image/music 1 c.jpg",
      "/assets/image/music 2 c.jpg",
    ],
  },
  {
    title: "Art Room",
    description:
      "At Beershiva School, our Art Rooms are dynamic centers where imagination knows no bounds. We provide a nurturing environment across all four branches for students to explore diverse mediums, develop technical skills, and discover their unique artistic voice. We believe that art is essential for developing critical thinking, observation skills, and emotional intelligence.",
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
