"use client";

import { motion, Variants } from "framer-motion";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50, "--progress": 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    "--progress": 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      delay,
    },
  }),
};

type Props = Readonly<{
  children: React.ReactNode;
}> & {
  delay?: number;
  amount?: number;
};

export default function FadeInUp({ children, delay = 0, amount = 0.4 }: Props) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}
