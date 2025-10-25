"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useHeroScrollAnim from "@/hooks/useHeroScrollAnim";
import FadeInUp from "@/components/ui/FadeInUp";
import ScrambleText from "@/components/ui/ScrambleText";

gsap.registerPlugin(ScrollTrigger);

const text = "A. Klimenko";

export default function Hero() {
  const { heroRef, containerRef, textRef, scrambledText } = useHeroScrollAnim({
    text,
  });

  return (
    <div ref={containerRef} className="relative h-[100vh]">
      <section
        ref={heroRef}
        className="relative h-screen bg-cover bg-no-repeat bg-[#010101] grid max-lg:items-center lg:items-end max-lg:pt-[6rem] lg:pb-[6.25rem]"
      >
        <div
          data-hero-background
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url(/images/Hero-bg.webp)`,
            backgroundPosition: "top center",
          }}
        />
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                rgba(31, 31, 31, 0.2) 0px,
                rgba(31, 31, 31, 0.2) 1px,
                transparent 1px,
                transparent 24px
              ),
              repeating-linear-gradient(
                90deg,
                rgba(31, 31, 31, 0.2) 0px,
                rgba(31, 31, 31, 0.2) 1px,
                transparent 1px,
                transparent 24px
              )
            `,
          }}
        />
        <div className="absolute inset-0 bg-black/50 lg:hidden" />

        <div className="container relative max-w-7xl mx-auto space-y-7 w-[90%] max-w-max max-lg:text-center">
          <FadeInUp>
            <span
              ref={textRef}
              className="text-[#E06100] text-left text-base font-medium uppercase leading-normal tracking-[5px]"
            >
              {scrambledText}
            </span>
          </FadeInUp>

          <FadeInUp delay={0.6}>
            <h1 className="text-[clamp(2.4rem,_calc(0.65rem+5.0vw),_4.8rem)] leading-tight md:leading-none font-[590] text-white">
              Web design /{" "}
              <span className="[-webkit-text-stroke-width:1px] stroke-1 [-webkit-text-stroke-color:#fff] stroke-white text-[#F8F8F800]">
                Digital Marketing
              </span>
            </h1>
          </FadeInUp>

          <FadeInUp delay={1.2}>
            <div className="flex max-lg:flex-col max-lg:items-center lg:justify-between gap-4 p-[0.625rem]">
              <p className="mb-[.9rem] text-base leading-[1.8] lg:max-w-2/5 text-white">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi
                vel dolorem sunt minus debitis modi.
              </p>

              <ScrambleText
                className="lg:self-start"
                size="small"
                text="Request a project"
              />
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
