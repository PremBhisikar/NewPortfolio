"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useServicesSectionAnim from "@/hooks/useServicesSectionAnim";
import FadeInUp from "@/components/ui/FadeInUp";
import ScrambleText from "@/components/ui/ScrambleText";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const { textRef, imageRef } = useServicesSectionAnim();

  return (
    <section className="relative bg-white text-[#010101] rounded-t-[1.25rem] max-lg:pt-8 pb-24 lg:pb-16">
      <div className="min-h-screen lg:grid max-lg:space-y-6 lg:grid-cols-4 items-center container max-w-7xl mx-auto w-[90%]">
        <div className="max-lg:w-[max(min(100%,13.25rem),50%)] lg:col-span-1 h-full max-lg:h-[max(19.625rem,40vh)] max-lg:overflow-hidden flex items-center">
          {/* Aspect Ratio 3/4 or 3:4 */}
          <img
            ref={imageRef}
            src="https://klmnko.de/wp-content/uploads/2025/02/Alexander-Klimenko.webp"
            alt=""
            className="max-lg:h-full lg:w-4/5 object-contain object-center [-webkit-mask-image:url('/images/mask_template03.svg')] [-webkit-mask-size:80%] [-webkit-mask-position:center_center] [-webkit-mask-repeat:no-repeat]"
          />
        </div>

        <div className="lg:col-span-3 flex flex-col gap-5">
          <FadeInUp>
            <div className="flex justify-between gap-4">
              <h2 className="text-xs font-[590] uppercase">
                This is what i can do for you
              </h2>
              <span className="text-xs font-[590] uppercase">(01)</span>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.4}>
            <p
              ref={textRef}
              className="text-[clamp(1.6rem,_calc(0.4018rem+3.7143vw),_3.1875rem)] lgg:text-[3.1rem] leading-tight md:leading-none"
            >
              As a web designer and digital expert, I combine creative, detailed
              design with strategic digital marketing expertise to unlock the
              full potential of your brand
            </p>
          </FadeInUp>

          <div>
            <FadeInUp delay={0.8}>
              <ScrambleText
                size="small"
                text="Arrange a consultation"
                className="mt-[1.5625rem] fill-[#010101] text-[#010101] border-[#00000030]"
              />
            </FadeInUp>
          </div>
        </div>
      </div>
    </section>
  );
}
