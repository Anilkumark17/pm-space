"use client";

import { SearchCheck, Clock, BadgeCheck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { StaggerContainer } from "./FadeIn";
import { FeatureCard } from "./FeatureCard";

const cards = [
  {
    icon: SearchCheck,
    title: "Detailed Feedback Across 10+ Resume Signals",
    description:
      "Your resume is reviewed against the signals PM recruiters actually screen for  impact, metrics, clarity, structure, and role relevance.",
    accent: "navy" as const,
  },
  {
    icon: Clock,
    title: "Personalized Resume Review Delivered Within 2 Hours",
    description:
      "No week-long waits. Receive a thorough, line-by-line review in your inbox within two hours of submitting your resume.",
    accent: "teal" as const,
  },
  {
    icon: BadgeCheck,
    title: "Your First Resume Review Is Free",
    description:
      "See the quality of feedback for yourself before committing to anything. Your first full review costs nothing.",
    accent: "orange" as const,
  },
];

export function ResumeReview() {
  return (
    <section id="resume-review" className="scroll-mt-24 border-t border-border bg-card py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading title="Resume Review" />
        <StaggerContainer className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <FeatureCard key={c.title} {...c} index={i} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
