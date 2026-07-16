"use client";

import { motion } from "framer-motion";

export function GradientBlobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="animate-blob absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[100px]"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="animate-blob absolute -right-24 top-1/3 h-[400px] w-[400px] rounded-full bg-accent-2/15 blur-[90px]"
        style={{ animationDelay: "-4s" }}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="animate-blob absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-navy/5 blur-[80px]"
        style={{ animationDelay: "-8s" }}
      />
    </div>
  );
}
