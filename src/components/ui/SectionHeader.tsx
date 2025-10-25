"use client";

import { motion } from "framer-motion";
import useSectionHeaderAnim from "@/hooks/useSectionHeaderAnim";

type Props = {
  text: string;
  count?: string;
  className?: string;
};

export default function SectionHeader({
  text,
  count = "",
  className = "",
}: Props) {
  const { ref, textRef, isInView, scrambled } = useSectionHeaderAnim({ text });

  return (
    <div
      ref={ref}
      className={`relative container max-w-7xl mx-auto w-[90%] flex justify-between gap-4 pb-6 mb-8 overflow-hidden border-b border-b-[#ffffff30] ${className}`}
    >
      <div className="relative">
        <h2 className="text-xs font-[590] uppercase" ref={textRef}>
          {scrambled}
        </h2>
      </div>

      {count && (
        <span className="text-xs font-[590] uppercase whitespace-nowrap">
          ({count})
        </span>
      )}

      {/* Animated underline border */}
      <motion.div
        className="absolute bottom-0 left-0 h-[1px] bg-(--foreground)/30"
        initial={{ width: 0 }}
        animate={isInView ? { width: "100%" } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
}
