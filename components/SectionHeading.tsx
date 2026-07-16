"use client";

import { FadeIn } from "./FadeIn";

type Props = {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export function SectionHeading({ label, title, description, align = "left", dark }: Props) {
  const center = align === "center";

  return (
    <FadeIn className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {label && (
        <span
          className={`inline-block text-xs font-semibold uppercase tracking-[0.25em] ${
            dark ? "text-accent" : "text-accent-2"
          }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-white/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </FadeIn>
  );
}
