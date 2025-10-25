"use client";

import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import useLetsTalkAnim from "@/hooks/useLetsTalkAnim";
import FadeInUp from "@/components/ui/FadeInUp";

const LINE_ONE = "Let's talk";
const LINE_TWO = "about your project";

const LetsTalkBanner = () => {
  const { text1, text2, isHovering, handleMouseEnter, handleMouseLeave } =
    useLetsTalkAnim({
      line_1: LINE_ONE,
      line_2: LINE_TWO,
    });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,_#1f1f1f_0px,_#1f1f1f_1px,_transparent_1px,_transparent_24px),repeating-linear-gradient(90deg,_#1f1f1f_0px,_#1f1f1f_1px,_transparent_1px,_transparent_24px)] opacity-40 pointer-events-none z-0" />

      <div className="relative w-[90%] mx-auto z-10 text-center">
        <FadeInUp>
          <Link
            href="/contact"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="inline-flex flex-wrap justify-center gap-x-2 h-28 items-center text-[clamp(1.6rem,_calc(0.4018rem+3.7143vw),_3.1875rem)] text-4xll bg-black px-[.5em] md:text-5xll font-bold group transition-all duration-300"
          >
            {/* Top line: Let's talk + image */}
            <div className="inline-flex items-center justify-center gap-4 relative">
              <span className="relative inline-block overflow-hidden border-b border-b-transparent group-hover:border-[#e06100] whitespace-nowrap transition-colors duration-500 ease">
                <span className="invisible">{LINE_ONE}</span>
                <span className="absolute inset-0" aria-hidden>
                  {text1}
                </span>
              </span>

              {/* Image */}
              <AnimatePresence>
                {isHovering && (
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: "4em" }}
                    exit={{ width: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: "easeOut",
                    }}
                    className="relative w-[4em] aspect-video overflow-visible"
                  >
                    <motion.img
                      src="https://images.unsplash.com/photo-1759401091238-ce8b8fe68cb1?w=300&auto=format&fit=crop&q=60"
                      alt="Icon"
                      width={48}
                      height={48}
                      className={`size-full rounded 2xl:rounded-md object-cover origin-center absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2`}
                    />
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom line: about your project + arrow */}
            <div className="inline-flex items-center justify-center gap-2">
              <span className="relative overflow-hidden whitespace-nowrap border-b border-b-transparent group-hover:border-[#e06100] transition-colors duration-500 ease">
                <span className="invisible">{LINE_TWO}</span>
                <span className="absolute inset-0" aria-hidden>
                  {text2}
                </span>
              </span>
              <FiArrowUpRight className="group-hover:text-[#e06100] text-2xl group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500 ease" />
            </div>
          </Link>
        </FadeInUp>
      </div>
    </section>
  );
};

export default LetsTalkBanner;
