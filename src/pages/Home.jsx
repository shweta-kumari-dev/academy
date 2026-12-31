import React from "react";
import { Faculty } from "../components/homeComponents/Faculty";
import { HeroCarousel } from "../components/homeComponents/HeroCarousel";
import { InquiryForm } from "../components/homeComponents/InquiryForm";
import { Programs } from "../components/homeComponents/Programs";
import { Testimonials } from "../components/homeComponents/Testimonials";

// import { WhyUs } from "../components/homeComponents/WhyUs";
import WhyUs from "../components/homeDesign/WhyUs";

// import { FAQ } from "../components/homeComponents/FAQ";
import FAQ from "../components/homeDesign/FAQ";

export default function Home() {

  return (
    <>
      <main>
        <HeroCarousel />
        <Programs />
        <WhyUs />
        <Faculty />
        <Testimonials />
        <FAQ />
        <InquiryForm />
      </main>
    </>
  );
}
