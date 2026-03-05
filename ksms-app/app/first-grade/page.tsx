import type { Metadata } from "next";
import FirstGradeContent from "@/components/sections/FirstGradeContent";

export const metadata: Metadata = {
  title: "First Grade Institution",
  description:
    "KSMS First Grade Institution offers post-secondary training, correspondence degrees, placement-oriented learning, and career development programmes for graduates.",
};

export default function FirstGradePage() {
  return <FirstGradeContent />;
}
