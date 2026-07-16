"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { StaggerItem } from "./FadeIn";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
  accent?: "navy" | "teal" | "orange";
};

const accents = {
  navy: { bg: "bg-navy/5", icon: "text-navy", line: "bg-navy" },
  teal: { bg: "bg-accent-2/10", icon: "text-accent-2", line: "bg-accent-2" },
  orange: { bg: "bg-accent/10", icon: "text-accent", line: "bg-accent" },
};

export function FeatureCard({ icon: Icon, title, description, index, accent = "navy" }: Props) {
  const c = accents[accent];

  return (
    <StaggerItem className="h-full">
      <motion.div
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-8"
        whileHover={{ y: -8, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
      >
        <div className={`absolute left-0 top-0 h-1 w-full origin-left scale-x-0 ${c.line} transition-transform duration-500 group-hover:scale-x-100`} />
        <span className="font-mono text-xs font-medium text-muted/50">0{index + 1}</span>
        <div className={`mt-5 flex h-12 w-12 items-center justify-center rounded-xl ${c.bg}`}>
          <Icon className={`h-5 w-5 ${c.icon}`} strokeWidth={2} />
        </div>
        <h3 className="mt-6 text-lg font-semibold leading-snug text-navy">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{description}</p>
        <motion.div
          className="mt-6 h-px w-0 bg-border group-hover:w-full"
          transition={{ duration: 0.5 }}
        />
      </motion.div>
    </StaggerItem>
  );
}
