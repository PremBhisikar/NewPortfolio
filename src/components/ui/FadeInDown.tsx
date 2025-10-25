"use client";

import { motion, Variants } from "framer-motion";

const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -50 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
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
};

export default function FadeInDown({ children, delay = 0 }: Props) {
  return (
    <motion.div
      variants={fadeInDown}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}
