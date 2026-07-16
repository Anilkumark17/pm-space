"use client";

import { Upload, MailCheck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Timeline } from "./Timeline";

const steps = [
  {
    icon: Upload,
    title: "Upload Your Resume & Target Job Description",
    description:
      "Share your current resume along with the job description you're targeting so the review is specific to your goal.",
  },
  {
    icon: MailCheck,
    title: "Receive Personalized Feedback & Improvement Areas Across 10+ Resume Signals via Email",
    description:
      "Within two hours, get a detailed review in your inbox with actionable edits you can apply right away.",
  },
];

export function ResumeProcess() {
  return (
    <section className="bg-bg py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          label="Resume Review Process"
          title="How Your Resume Review Works"
          align="center"
        />
        <Timeline steps={steps} />
      </div>
    </section>
  );
}
