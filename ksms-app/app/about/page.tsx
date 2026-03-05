import type { Metadata } from "next";
import AboutHero from "@/components/sections/AboutHero";
import MissionVision from "@/components/sections/MissionVision";
import AcademicStructure from "@/components/sections/AcademicStructure";
import SkillPhilosophy from "@/components/sections/SkillPhilosophy";
import SportsIntegration from "@/components/sections/SportsIntegration";
import Timeline from "@/components/sections/Timeline";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Kamachi Shanmugam Matriculation Higher Secondary School — our mission, vision, academic structure, and 35+ years of educational excellence.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <AcademicStructure />
      <SkillPhilosophy />
      <SportsIntegration />
      <Timeline />
      <CallToAction />
    </>
  );
}
