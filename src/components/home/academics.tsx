import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { poppins } from "@/utils/font";

const ACADEMIC_TABS = [
  {
    value: "early-years",
    trigger: "Early Years",
    badge: "Nursery & Kindergarten",
    title: "Early Years",
    image: "/assets/image/early c.jpg",
    description:
      "In our Early Years program, we focus on providing a nurturing and stimulating environment for young learners. Through play-based learning and structured activities, we lay the foundation for cognitive, social, and emotional development.",
    tags: [
      { label: "Holistic Growth", dotClass: "bg-[#E8524A]" },
      { label: "Expert Faculty", dotClass: "bg-[#4AA3E8]" },
    ],
  },
  {
    value: "elementry-school",
    trigger: "Elementary",
    badge: "Classes I to V",
    title: "Elementary School",
    image: "/assets/image/elementory c.jpg",
    description:
      "At Beershiva School's Elementary School, we strive to ignite curiosity and passion for knowledge. Our curriculum blends academic rigor with creative exploration, building a strong foundation in a supportive and engaging environment.",
    tags: [
      { label: "Creative Learning", dotClass: "bg-[#E8524A]" },
      { label: "Strong Foundation", dotClass: "bg-[#4AA3E8]" },
    ],
  },
  {
    value: "middle-school",
    trigger: "Middle School",
    badge: "Classes VI to VIII",
    title: "Middle School",
    image: "/assets/image/middle c.jpg",
    description:
      "In Middle School, we empower students to explore and excel academically while nurturing their personal growth. Our curriculum deepens subject understanding and builds critical thinking, confidence, and resilience.",
    tags: [
      { label: "Critical Thinking", dotClass: "bg-[#E8524A]" },
      { label: "Skill Building", dotClass: "bg-[#4AA3E8]" },
    ],
  },
  {
    value: "high-school",
    trigger: "High School",
    badge: "Classes IX to XII",
    title: "High School",
    image: "/assets/image/high c.jpg",
    description:
      "At Beershiva School's High School, we focus on academic excellence and preparing students for future success through rigorous coursework, leadership opportunities, extracurricular activities, and college and career readiness.",
    tags: [
      { label: "Academic Rigor", dotClass: "bg-[#E8524A]" },
      { label: "Career Readiness", dotClass: "bg-[#4AA3E8]" },
    ],
  },
  {
    value: "examination",
    trigger: "Examination",
    badge: "Evaluation & Assessment",
    title: "Examination",
    image: "/assets/image/exam c.jpg",
    description:
      "Examinations at Beershiva School are conducted with fairness, transparency, and academic integrity. Through regular assessments, standardized tests, and project-based evaluations, we provide clear feedback to support continuous growth.",
    tags: [
      { label: "Fair Assessment", dotClass: "bg-[#E8524A]" },
      { label: "Continuous Growth", dotClass: "bg-[#4AA3E8]" },
    ],
  },
];

const Academics = () => {
  return (
    <section
      aria-labelledby="academics-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto">
          <h2
            id="academics-heading"
            className={`${poppins.className} text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight`}
          >
            Academics
          </h2>
          <div
            className="w-10 h-[3px] rounded-full bg-[#E8524A] mx-auto mt-2.5"
            aria-hidden="true"
          />
          <p className="mt-3 text-xs sm:text-sm text-[#6E6784] leading-relaxed">
            A legacy of excellence in education, nurturing students from their
            early years through high school graduation.
          </p>
        </div>

        {/* Pill Tabs + Card Panel */}
        <Tabs defaultValue="early-years" className="mt-9">
          <div className="max-w-3xl mx-auto">
            <TabsList
              aria-label="Academic stages"
              className="w-full h-auto rounded-full bg-[#F3EFFB] p-1.5 flex items-center justify-start md:justify-between gap-1 overflow-x-auto"
            >
              {ACADEMIC_TABS.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="flex-none md:flex-1 rounded-full px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#34235C] hover:text-[#26184B] whitespace-nowrap transition-all border border-transparent data-[state=active]:bg-[#34235C] data-[state=active]:text-white data-[state=active]:border-[#34235C] data-[state=active]:shadow-[0_6px_18px_rgba(52,35,92,0.28)]"
                >
                  {tab.trigger}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {ACADEMIC_TABS.map((tab) => (
            <TabsContent
              key={tab.value}
              value={tab.value}
              className="mt-8 focus-visible:outline-none"
            >
              <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-[#F0ECF8] p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(38,24,75,0.07)] grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-10 items-center">
                <div className="md:col-span-6">
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(38,24,75,0.14)] bg-gray-100">
                    <Image
                      src={tab.image}
                      alt={`${tab.title} at Beershiva School`}
                      fill
                      sizes="(max-width: 768px) 90vw, 420px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="md:col-span-6">
                  <span className="inline-flex items-center rounded-full bg-[#FDF0F0] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#C93636]">
                    {tab.badge}
                  </span>

                  <h3
                    className={`${poppins.className} mt-4 text-2xl sm:text-3xl font-extrabold text-[#26184B] tracking-tight`}
                  >
                    {tab.title}
                  </h3>

                  <p className="mt-3.5 text-[13px] sm:text-sm text-[#5C5570] leading-[1.75]">
                    {tab.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {tab.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FAF9FC] border border-[#EFEBF7] px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#3B3354]"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${tag.dotClass}`}
                          aria-hidden="true"
                        />
                        <span>{tag.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Academics;
