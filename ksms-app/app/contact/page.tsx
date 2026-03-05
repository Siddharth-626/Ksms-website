import type { Metadata } from "next";
import ContactContent from "@/components/sections/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Kamachi Shanmugam Matriculation Higher Secondary School. Find our location in Cuddalore OT, Tamil Nadu, phone numbers, email, and office hours.",
};

export default function ContactPage() {
  return <ContactContent />;
}
