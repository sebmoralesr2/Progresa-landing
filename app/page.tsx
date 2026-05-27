import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/home/Footer";
import GuidesSection from "@/components/home/GuidesSection";
import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import ProjectTypes from "@/components/home/ProjectTypes";
import SuccessStories from "@/components/home/SuccessStories";
import WhatIsProgresa from "@/components/home/WhatIsProgresa";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#171717]">
      <Header />
      <Hero />
      <WhatIsProgresa />
      <HowItWorks />
      <ProjectTypes />
      <SuccessStories />
      <GuidesSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
