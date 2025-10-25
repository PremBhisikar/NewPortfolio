"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/utils/cn";

type Props = { amount?: number; className?: string };

export default function Divider({ amount = 0.5, className = "" }: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount });

  return (
    <motion.div
      ref={ref}
      className={cn("h-[1px] bg-(--foreground)/30", className)}
      initial={{ width: 0 }}
      animate={isInView ? { width: "100%" } : {}}
      transition={{ duration: 1, ease: "easeOut" }}
    />
  );
}
