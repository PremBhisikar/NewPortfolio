"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useServiceDetailsAnim from "@/hooks/useServiceDetailsAnim";
import FadeInUp from "@/components/ui/FadeInUp";
import SectionHeader from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    phase: "Basis",
    title: "Web Design",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque porro quis beatae itaque delectus eveniet qui corrupti aut quas cupiditate omnis repellat aspernatur asperiores quasi placeat esse sequi, voluptatem blanditiis.",
    bullets: [
      "Responsive design",
      "React / Next.js integration",
      "CMS or headless support",
    ],
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/services-webdesign.webp",
  },
  {
    phase: "Phase 1",
    title: "UI/UX Design",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque porro quis beatae itaque delectus eveniet qui corrupti aut quas cupiditate omnis repellat aspernatur asperiores quasi placeat esse sequi, voluptatem blanditiis.",
    bullets: [
      "Responsive design",
      "React / Next.js integration",
      "CMS or headless support",
    ],
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/services-branding.webp",
  },
  {
    phase: "Phase 2",
    title: "SEO",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque porro quis beatae itaque delectus eveniet qui corrupti aut quas cupiditate omnis repellat aspernatur asperiores quasi placeat esse sequi, voluptatem blanditiis.",
    bullets: [
      "Responsive design",
      "React / Next.js integration",
      "CMS or headless support",
    ],
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/services-advertising.webp",
  },
];

const ServiceDetailsSection = () => {
  const { containerRef, imageContainerRef } = useServiceDetailsAnim({
    services,
  });

  return (
    <section className="relative min-h-screen pb-24">
      <div className="">
        <FadeInUp>
          <SectionHeader text="Services in details" count="02" />
        </FadeInUp>
      </div>

      <div className="relative">
        {/* Grid-like background using repeating gradient */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,_#f3f4f6_0px,_#f3f4f6_1px,_transparent_1px,_transparent_20px),repeating-linear-gradient(90deg,_#f3f4f6_0px,_#f3f4f6_1px,_transparent_1px,_transparent_20px)] opacity-50 pointer-events-none" />

        <div
          ref={containerRef}
          className="container max-w-7xl mx-auto w-[90%] flex flex-col lg:flex-row py-24 gap-12 relative"
          style={
            {
              "--edge-spacer": "2rem",
            } as React.CSSProperties
          }
        >
          {/* Left - Full Height Sections */}
          <div className="flex-1 [&>*+*]:mt-[calc(2*var(--edge-spacer))]">
            {services.map((service, index) => (
              <div
                key={index}
                id={`service-${index}`}
                className="lg:h-[calc(100vh-2*var(--edge-spacer))] flex flex-col justify-center"
              >
                <div className="relative z-10 space-y-4">
                  <div className="lg:!mb-[3.125rem]">
                    <FadeInUp>
                      <p className="flex items-center gap-2 max-w-3/5 text-[.9375rem] uppercase text-[#E06100] font-[590] tracking-[0.3125rem] after:content-[''] after:scale-x-(--progress) after:block after:border-b after:border-[#7a7a7a5c] after:flex-1 after:transition-transform after:origin-left after:duration-300 after:ease">
                        {service.phase}
                      </p>
                    </FadeInUp>
                  </div>

                  <div className="lg:hidden">
                    <FadeInUp>
                      <div className="relative aspect-[4/3]">
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover object-center rounded 2xl:rounded-md"
                        />
                      </div>
                    </FadeInUp>
                  </div>

                  <div className="lg:!mb-[2.125rem]">
                    <FadeInUp>
                      <h2 className="text-[clamp(2.4rem,calc(0.65rem+5.6vw),5.2rem)] bg-[white] leading-tight lg:leading-none font-[590]">
                        {service.title}
                      </h2>
                    </FadeInUp>
                  </div>

                  <FadeInUp>
                    <p className="max-lg:text-sm lg:w-[80%] 2xl:w-[70%] text-gray-700 leading-relaxed">
                      {service.description}
                    </p>
                  </FadeInUp>

                  <ul className="space-y-2 mt-4">
                    {[
                      "Feature A or task explanation",
                      "Benefit or approach",
                      "Another point here",
                    ].map((point, idx) => (
                      <FadeInUp key={idx} delay={0.2 * idx}>
                        <li
                          // key={idx}
                          className="relative max-lg:text-sm text-gray-700 flex gap-3.5 items-center"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="800px"
                            height="800px"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="size-[1em]"
                          >
                            <path
                              d="M10 20H8V4h2v2h2v3h2v2h2v2h-2v2h-2v3h-2v2z"
                              fill="#000000"
                            />
                          </svg>
                          <span>{point}</span>
                        </li>
                      </FadeInUp>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Sticky Image Reveal */}
          <div className="flex-1 relative max-lg:hidden">
            <div
              ref={imageContainerRef}
              className="sticky top-(--edge-spacer) h-[calc(100vh-2*var(--edge-spacer))] w-full flex items-center justify-center"
            >
              <div className="w-full relative aspect-square rounded overflow-hidden shadow-[0px_10px_20px_10px_rgba(0,0,0,0.2)] 2xl:rounded-md">
                {services.map((service, index) => (
                  <img
                    key={index}
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className={`absolute w-full h-full object-cover image-${index}`}
                    style={{
                      opacity: 0,
                      // clipPath: "inset(100% 0% 0% 0%)", // Start hidden
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <FadeInUp>
          <div className="container max-w-7xl mx-auto w-[90%] ml-auto">
            <p className="text-[clamp(1.3rem,_calc(0.4018rem+3.7143vw),_3.1875rem)] lgg:text-[3.1rem] leading-tight md:leading-none relative z-10">
              <span className="ml-[35%]">Web design, marketing, and</span> SEO
              are like puzzle pieces—strong individually, but only truly
              powerful when perfectly integrated. With my experience, I combine
              these elements into a creative and profitable unit that shapes
              your digital success.
            </p>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
};

export default ServiceDetailsSection;
