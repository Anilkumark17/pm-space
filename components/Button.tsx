"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "white";
  size?: "md" | "lg";
  className?: string;
};

const styles = {
  primary:
    "bg-navy text-white hover:bg-[#152540] shadow-[0_4px_24px_rgba(10,22,40,0.25)]",
  secondary:
    "bg-transparent text-navy border-2 border-navy/15 hover:border-navy/30 hover:bg-white",
  white: "bg-white text-navy hover:bg-white/90 shadow-lg shadow-black/10",
};

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-[15px]",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  const isExternal = href.startsWith("http");

  return (
    <motion.a
      href={href}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${styles[variant]} ${sizes[size]} ${className}`}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </motion.a>
  );
}
