"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type RefObject } from "react";

const experience = [
  { company: "Amagi", role: "Principal II — Product" },
  { company: "Informatica", role: "Principal Product Manager" },
  { company: "Allsight", role: "Technical Product Manager" },
];

function MentorContent() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
      <div className="mx-auto w-full max-w-[220px] lg:max-w-none">
        <div className="overflow-hidden rounded-xl">
          <Image
            src="/vidya-sagar-panati.jpeg"
            alt="Vidya Sagar Panati — Principal Product Manager"
            width={400}
            height={480}
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/35">
          Mentor
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Vidya Sagar Panati
        </h2>
        <p className="mt-2 text-sm text-white/50">
          Principal Product Manager · TEDx Speaker
        </p>

        <ul className="mt-6 space-y-2.5">
          {experience.map((item) => (
            <li key={item.company} className="flex items-baseline gap-3 text-sm">
              <span className="font-medium text-white/85">{item.company}</span>
              <span className="text-white/25">—</span>
              <span className="text-white/45">{item.role}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/50">
          16+ years building enterprise products. Scaled platforms to $1M+ ARR.
          Now mentors aspiring PMs on decisions that get you hired.
        </p>

        <div className="mt-6 flex items-center gap-5">
          <a
            href="https://forms.gle/rRW7wAMwxXXkULrC9"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-white underline-offset-4 transition-colors hover:underline"
          >
            Book a free session
          </a>
          <a
            href="https://www.linkedin.com/in/vidyasagarpanati/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-white/45 transition-colors hover:text-white/80"
            aria-label="Vidya Sagar Panati on LinkedIn"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

function MentorScrollContent({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.6, 0.9, 1],
    [0, 1, 1, 0.55, 0.2]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.15, 0.6, 0.9, 1],
    [28, 0, 0, -12, -24]
  );

  return (
    <motion.div
      style={{ opacity, y }}
      className="relative mx-auto max-w-4xl px-5 lg:px-8"
    >
      <MentorContent />
    </motion.div>
  );
}

export function MentorSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="mentor"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-navy py-20 sm:py-24"
    >
      {mounted ? (
        <MentorScrollContent sectionRef={sectionRef} />
      ) : (
        <div className="relative mx-auto max-w-4xl px-5 lg:px-8">
          <MentorContent />
        </div>
      )}
    </section>
  );
}
