"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";

const points = [
  "No Login Required",
  "No Credit Card Required",
  "First Mock Interview Is On Us",
];

export function FinalCTA() {
  return (
    <section id="schedule" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#1a3a5c] to-[#0d2847]" />
            <motion.div
              className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/30 blur-[100px]"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent-2/25 blur-[100px]"
              animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 10, repeat: Infinity, delay: 2 }}
            />
            <div aria-hidden className="bg-grid absolute inset-0 opacity-[0.06]" />

            <div className="relative px-8 py-20 text-center sm:px-16 sm:py-24">
              <SectionHeading
                title="Ready to Land Your Dream PM Role?"
                description="Book your first Mock Interview or Resume Review completely free."
                align="center"
                dark
              />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-10"
              >
                <Button href="https://forms.gle/rRW7wAMwxXXkULrC9" variant="white" size="lg">
                  Schedule Now
                </Button>
              </motion.div>

              <ul className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-10">
                {points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-2.5 text-sm font-medium text-white/80"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/10">
                      <Check className="h-3 w-3 text-accent-2" strokeWidth={3} />
                    </span>
                    {p}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
