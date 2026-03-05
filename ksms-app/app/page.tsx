import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import SchoolHighlights from "@/components/sections/SchoolHighlights";
import AcademicExcellence from "@/components/sections/AcademicExcellence";
import SportsExcellence from "@/components/sections/SportsExcellence";
import Statistics from "@/components/sections/Statistics";
import TeacherHighlights from "@/components/sections/TeacherHighlights";
import Gallery from "@/components/sections/Gallery";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "KSMS School — Academic Excellence in Cuddalore OT",
  description:
    "Kamachi Shanmugam Matriculation Higher Secondary School in Cuddalore OT — delivering academic excellence, skill development, and sports achievements since 1989.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <SchoolHighlights />
      <AcademicExcellence />
      <Statistics />
      <SportsExcellence />
      <TeacherHighlights />
      <Gallery />
      <CallToAction />
    </>
  );
}
