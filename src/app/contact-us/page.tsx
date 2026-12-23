// @ts-nocheck
import Banner from "@/components/banner";
import ContactUsCard from "@/components/contact-us/contact-us-card";
import React from "react";

const page = () => {
  return (
    <>
      <Banner
        source="/assets/image/aboutImage.jpg"
        title="Contact Us"
        description="Beershiva - Chaukhutia"
      />
      <ContactUsCard />
      <div
        style={{
          width: "100%",
        }}
      >
        <iframe
          title="Beershiva Public School Chaukhutia location map"
          width="100%"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?width=100%25&amp;height=400&amp;hl=en&amp;q=Beershiva%20Public%20School%2C%20Chaukhutia%2C%20Almora%2C%20Uttarakhand%20263601&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
        />
      </div>
    </>
  );
};

export default page;
