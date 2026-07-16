"use client";

import { Target, FileText, Gift } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { StaggerContainer } from "./FadeIn";
import { FeatureCard } from "./FeatureCard";

const cards = [
  {
    icon: Target,
    title: "Identify Your Strengths & Gaps Across 10+ Interview Signals",
    description:
      "Evaluated against a structured rubric covering product sense, execution, communication, and more  so you know exactly where you stand.",
    accent: "navy" as const,
  },
  {
    icon: FileText,
    title: "Personalized Feedback Report Delivered Within 15 Minutes",
    description:
      "Walk away with a detailed, written report immediately after your session  including concrete improvement areas and next steps.",
    accent: "teal" as const,
  },
  {
    icon: Gift,
    title: "Try Your First Mock Interview for Free",
    description:
      "Experience the full interview and feedback process at no cost. No login, no credit card just book a slot and show up.",
    accent: "orange" as const,
  },
];

export function MockInterview() {
  return (
    <section id="mock-interview" className="scroll-mt-24 border-t border-border bg-card py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading title="Mock Interview" />
        <StaggerContainer className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <FeatureCard key={c.title} {...c} index={i} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
