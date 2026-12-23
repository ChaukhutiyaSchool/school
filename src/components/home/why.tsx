import React from "react";
import { poppins } from "@/utils/font";
import {
  Activity,
  Award,
  BookOpenCheck,
  MonitorPlay,
  Presentation,
  ShieldCheck,
} from "lucide-react";

const WHY_ITEMS = [
  {
    title: "Experienced Faculty",
    description:
      "Dedicated, well-qualified teachers who mentor every student with personal attention and care.",
    cardClass: "bg-[#EDE7FA] border border-[#E5DDF7] text-[#26184B]",
    descClass: "text-[#5B5470]",
    iconBoxClass: "bg-white/90 text-[#34235C] shadow-sm",
    icon: <Presentation className="w-5 h-5" />,
  },
  {
    title: "Our Achievers",
    description:
      "Students who consistently excel in CBSE board examinations, academics, and co-curricular milestones.",
    cardClass:
      "bg-white border border-[#EFEBF7] text-[#26184B] shadow-[0_8px_28px_rgba(38,24,75,0.04)]",
    descClass: "text-[#5B5470]",
    iconBoxClass: "bg-[#F6F4FA] text-[#34235C]",
    icon: <Award className="w-5 h-5" />,
  },
  {
    title: "Safe Campus",
    description:
      "A secure, disciplined, and supportive campus environment designed for student well-being.",
    cardClass: "bg-[#EDE7FA] border border-[#E5DDF7] text-[#26184B]",
    descClass: "text-[#5B5470]",
    iconBoxClass: "bg-white/90 text-[#34235C] shadow-sm",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    title: "Modern Education",
    description:
      "Interactive classrooms, well-equipped science and computer labs, and activity-based learning.",
    cardClass:
      "bg-[#392667] border border-[#392667] text-white shadow-[0_12px_30px_rgba(38,24,75,0.16)]",
    descClass: "text-white/85",
    iconBoxClass: "bg-white/10 border border-white/10 text-white",
    icon: <MonitorPlay className="w-5 h-5" />,
  },
  {
    title: "Academic Excellence",
    description:
      "A structured CBSE curriculum that builds strong conceptual foundations and critical thinking.",
    cardClass:
      "bg-white border border-[#EFEBF7] text-[#26184B] shadow-[0_8px_28px_rgba(38,24,75,0.04)]",
    descClass: "text-[#5B5470]",
    iconBoxClass: "bg-[#F6F4FA] text-[#34235C]",
    icon: <BookOpenCheck className="w-5 h-5" />,
  },
  {
    title: "Sports & Co-Curriculars",
    description:
      "Encouraging physical fitness, teamwork, and sportsmanship through regular games and activities.",
    cardClass:
      "bg-[#392667] border border-[#392667] text-white shadow-[0_12px_30px_rgba(38,24,75,0.16)]",
    descClass: "text-white/85",
    iconBoxClass: "bg-white/10 border border-white/10 text-white",
    icon: <Activity className="w-5 h-5" />,
  },
];

const Why = () => {
  return (
    <section
      aria-labelledby="why-school-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto">
          <h2
            id="why-school-heading"
            className={`${poppins.className} text-3xl sm:text-4xl font-extrabold text-[#26184B] tracking-tight`}
          >
            Why Beershiva School
          </h2>
          <div
            className="w-10 h-[3px] rounded-full bg-[#E8524A] mx-auto mt-2.5"
            aria-hidden="true"
          />
          <p className="mt-3 text-xs sm:text-sm text-[#6E6784] leading-relaxed">
            Discover what makes us the preferred choice for excellence in
            education and holistic growth.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_ITEMS.map((item) => (
            <article
              key={item.title}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[185px] ${item.cardClass}`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3
                  className={`${poppins.className} text-lg font-bold leading-snug`}
                >
                  {item.title}
                </h3>
                <div
                  className={`w-10 h-10 rounded-lg shrink-0 flex items-center justify-center ${item.iconBoxClass}`}
                  aria-hidden="true"
                >
                  {item.icon}
                </div>
              </div>

              <p
                className={`mt-4 text-xs sm:text-[13px] leading-relaxed ${item.descClass}`}
              >
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Why;
