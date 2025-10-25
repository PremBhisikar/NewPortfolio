"use client";

import { motion } from "framer-motion";
import useGreetingMarqueeAnim from "@/hooks/useGreetingMarqueeAnim";

const greetings = ["नमस्ते", "こんにちは", "Hola", "Bonjour", "Hello", "Ciao"];

const GreetingMarquee = () => {
  const { containerRef, scrollDirection } = useGreetingMarqueeAnim();

  return (
    <div
      ref={containerRef}
      className="overflow-hidden border-y-2 border-black/60 py-4 whitespace-nowrap flex justify-center items-center"
    >
      {/* GSAP Animation Wrapper for the Marquee */}
      {new Array(3).fill(0).map((_, idx) => (
        <motion.div
          key={idx}
          className={`inline-block marquee shrink-0 overflow-hidden ${
            scrollDirection === "right-to-left"
              ? "animate-marquee-reverse"
              : "animate-marquee"
          }`}
        >
          {/* Displaying the greetings text */}
          {[...greetings, ...greetings, ...greetings].map((greeting, index) => (
            <span key={index} className="text-[7.5vw]">
              <span className="font-semibold mx-[0.125em]">{greeting}</span>
              <span className="font-semibold mx-[0.125em]">•</span>
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
};

export default GreetingMarquee;
