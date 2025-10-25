import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { motion, useInView } from "framer-motion";
import useScrambleText from "@/hooks/useScrambleText";

type Props = {
  text: string;
};

export default function useSectionHeaderAnim({ text }: Props) {
  const ref = useRef(null);
  const textRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 1 }); // Only once, when 100% in view

  const scrambled = useScrambleText(text, isInView, 1200); // duration

  useGSAP(() => {
    gsap.set(textRef.current, { filter: "blur(2.5px)" });

    if (isInView) {
      gsap.to(textRef.current, {
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power2.out",
        delay: 0.3,
      });
    }
  }, [isInView]);

  return { ref, textRef, isInView, scrambled };
}
