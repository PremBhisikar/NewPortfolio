"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useProjectSectionAnim from "@/hooks/useProjectSectionAnim";
import FadeInUp from "@/components/ui/FadeInUp";
import SectionHeader from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Project A",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ruffbau.webp",
  },
  {
    title: "Project B",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ev-rent.webp",
  },
  {
    title: "Project C",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-rapid.webp",
  },
  {
    title: "Project D",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ruffbau.webp",
  },
  {
    title: "Project E",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ev-rent.webp",
  },
  {
    title: "Project F",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-rapid.webp",
  },
];

const ProjectsSection = () => {
  const { headerRef, containerRef, horizontalRef } = useProjectSectionAnim();

  return (
    <section>
      <div className="pt-16 will-change-transform" ref={headerRef}>
        <SectionHeader text="Projects" count="03" />
      </div>

      <div
        ref={containerRef}
        className="relative w-full min-h-screen overflow-hidden"
      >
        {/* Heading + Description */}
        <div className="container max-w-7xl w-[90%] mx-auto pt-20">
          <div className="flex max-lg:flex-col items-center lg:justify-between lg:[&>*:first-child]:w-1/2 lg:[&>*:last-child]:w-2/5">
            <FadeInUp>
              <h2 className="text-[clamp(1.6rem,_calc(0.4018rem+3.7143vw),_3.1875rem)] 2xl:text-[3.1rem] font-[590] leading-tight">
                Website creations and client projects
              </h2>
            </FadeInUp>
            <FadeInUp>
              <div className="max-lg:pt-[5%] lg:pl-[10%]">
                <p className="max-lg:text-sm text-gray-700 leading-relaxed">
                  Get to know me, my working style, and my values ​​through an
                  insight into my projects, which stand for quality, structure,
                  and sustainable solutions.
                </p>
              </div>
            </FadeInUp>
          </div>
        </div>

        {/* Horizontal Scroll Container */}
        <div
          ref={horizontalRef}
          className="flex w-max space-x-[5vw] lg:space-x-4 2xl:space-x-8 px-[5%] mt-12"
        >
          {projects.map((project, index) => (
            <React.Fragment key={index}>
              {index === 0 && <div className="w-[30vw] max-lg:hidden" />}
              <div className="shrink-0 w-[90vw] lg:w-[min(41.625rem,calc(50vw-1rem))] min-h-[calc(70vh-6rem)] lg:cursor-[url('/arrow-up-right-64x64.png'),auto]">
                <div className="relative aspect-[1.5] overflow-hidden shadow-lg bg-white flex flex-col rounded 2xl:rounded-md">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale-100 hover:grayscale-0 transition-all ease duration-500 rounded 2xl:rounded-md"
                  />
                  <span className="text-xs uppercase font-normal md:text-sm lg:text-base absolute top-[1.25rem] right-[1.25rem] w-fit p-[.25em_.5em] bg-black text-white rounded 2xl:rounded-md">
                    {project.title}
                  </span>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
