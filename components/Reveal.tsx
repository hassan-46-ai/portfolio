"use client";
import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} initial={{ y: 16 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>{children}</motion.div>
    </MotionConfig>
  );
}
