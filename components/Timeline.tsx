"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { StaggerContainer, StaggerItem } from "./FadeIn";

export type Step = { icon: LucideIcon; title: string; description: string };

export function Timeline({ steps }: { steps: Step[] }) {
  const two = steps.length === 2;

  return (
    <StaggerContainer className={`relative mt-16 grid gap-8 ${two ? "md:grid-cols-2 md:max-w-4xl md:mx-auto" : "lg:grid-cols-3"}`}>
      {/* Animated connector line */}
      <div aria-hidden className="absolute left-[16.67%] right-[16.67%] top-[2.75rem] hidden h-0.5 lg:block">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-accent-2 via-accent to-accent-2"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {steps.map((step, i) => (
        <StaggerItem key={step.title}>
          <motion.div
            className="group relative flex flex-col items-center text-center"
            whileHover={{ y: -4 }}
          >
            <motion.div
              className="relative z-10 flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-2xl bg-navy text-white shadow-lg shadow-navy/20"
              whileHover={{ scale: 1.08, rotate: 3 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <step.icon className="h-5 w-5" strokeWidth={1.75} />
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                {i + 1}
              </span>
            </motion.div>
            <h3 className="mt-6 max-w-xs text-base font-semibold leading-snug text-navy">{step.title}</h3>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-muted">{step.description}</p>
          </motion.div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
