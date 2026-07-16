"use client";

import { ClipboardList, Video, MessageSquareText } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Timeline } from "./Timeline";

const steps = [
  {
    icon: ClipboardList,
    title: "Complete a 5-Question Intake Form & Book Your Slot",
    description:
      "Tell us about your background and target roles so the session is tailored to you. Booking takes under two minutes.",
  },
  {
    icon: Video,
    title: "Attend a 1:1 Mock Interview on Google Meet",
    description:
      "Face realistic PM interview questions in a live session with a Senior Product Manager just like the real thing.",
  },
  {
    icon: MessageSquareText,
    title: "Receive Personalized Feedback & Improvement Areas Across 10+ Interview Signals",
    description:
      "Get a structured feedback report highlighting your strengths, gaps, and a clear plan to improve before the real interview.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-bg py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading title="How It Works" align="center" />
        <Timeline steps={steps} />
      </div>
    </section>
  );
}
