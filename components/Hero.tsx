"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle2, Mic, Video } from "lucide-react";
import { Button } from "./Button";
import { GradientBlobs } from "./GradientBlobs";

const signals = [
  { label: "Product Sense", score: 88 },
  { label: "Prioritization", score: 82 },
  { label: "Communication", score: 90 },
];

function HeroPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), {
    stiffness: 200,
    damping: 28,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-3, 3]), {
    stiffness: 200,
    damping: 28,
  });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="relative mx-auto w-full max-w-[400px] lg:ml-auto lg:mr-0">
      <div
        aria-hidden
        className="absolute -inset-4 rounded-2xl bg-navy/8 blur-2xl"
      />

      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        className="relative"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_60px_rgba(10,22,40,0.12)]">
          {/* Live interview header */}
          <div className="flex items-center justify-between border-b border-border bg-navy px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <Video className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Your Mock Interview</p>
                <p className="text-[11px] text-white/45">1:1 on Google Meet</p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white/80">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Live
            </span>
          </div>

          {/* You as the interviewee */}
          <div className="border-b border-border px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-sm font-bold text-white">
                  You
                </div>
                <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-navy">
                  <Mic className="h-2.5 w-2.5 text-white" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-navy">Interviewee</p>
                <p className="text-xs text-muted">Practicing for your next PM round</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-navy">8.6</p>
                <p className="text-[10px] font-medium text-muted">your score</p>
              </div>
            </div>
          </div>

          {/* Your interview signals */}
          <div className="px-4 py-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
              Your interview signals
            </p>
            <div className="mt-3 space-y-3">
              {signals.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + i * 0.1, duration: 0.45 }}
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-xs font-medium text-navy">{s.label}</span>
                    <span className="text-xs font-semibold text-navy">{s.score}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-border">
                    <motion.div
                      className="h-full rounded-full bg-navy"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      style={{ transformOrigin: "left", width: `${s.score}%` }}
                      transition={{
                        delay: 0.6 + i * 0.1,
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* What you walk away with */}
          <div className="border-t border-border bg-bg px-4 py-3.5">
            <div className="flex flex-wrap gap-2">
              {["Strengths mapped", "Gaps flagged", "Next steps"].map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.85 + i * 0.08 }}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-navy"
                >
                  <CheckCircle2 className="h-3 w-3 text-navy/60" />
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-28 sm:pt-36 lg:pb-28 lg:pt-40"
    >
      <GradientBlobs />
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-accent-2"
            >
              Hello Future PMs!
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-7 text-[2.5rem] font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]"
            >
              Ace Your{" "}
              <span className="highlight text-gradient">Product Management</span>{" "}
              Interviews
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted"
            >
              Get a free Mock Interview or Resume Review conducted by a Senior
              Product Manager. Receive actionable feedback on your interview
              readiness and stand out in your next PM interview.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button href="https://forms.gle/rRW7wAMwxXXkULrC9" size="lg">
                Schedule Free Session
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#mentor" variant="secondary" size="lg">
                Learn More
              </Button>
            </motion.div>
          </div>

          <HeroPanel />
        </div>
      </div>
    </section>
  );
}
