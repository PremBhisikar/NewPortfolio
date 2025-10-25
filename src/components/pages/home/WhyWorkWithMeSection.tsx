"use client";

import { useState } from "react";
import Link from "next/link";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { MdAdd, MdRemove } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import useWhyWorkWithMeAnim from "@/hooks/useWhyWorkWithMeAnim";
import SectionHeader from "@/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "I offer a range of web development services, including full-stack web development, custom UI/UX design, SEO optimization, performance tuning, and web application management. I work closely with businesses to understand their specific needs, helping them build scalable and high-performing websites that engage users and drive conversions. Whether you're launching a startup or scaling an existing business, my services are tailored to align with your goals.",
  },
  {
    question: "What tech stacks do you use?",
    answer:
      "I primarily work with modern, reliable, and scalable technologies like React, Next.js, TypeScript, Tailwind CSS, Node.js, and various CMS integrations (such as WordPress, Contentful, and Sanity). I also have experience with cloud platforms like AWS and DigitalOcean for hosting and deployment. My goal is to use the best tools for the job, ensuring fast, responsive websites with excellent performance.",
  },
  {
    question: "Can I hire you for short-term projects?",
    answer:
      "Absolutely! I am available for both short-term and long-term engagements. Whether you have a small one-time project, a specific feature you need built, or a larger ongoing development effort, I am happy to discuss your requirements. I understand the importance of timely delivery and am committed to working efficiently to meet deadlines. Let me know the scope of your project, and we can figure out a solution that works for both of us.",
  },
  {
    question: "What is your approach to UI/UX design?",
    answer:
      "My approach to UI/UX design revolves around user-centered design principles. I believe in creating intuitive, visually appealing, and functional designs that enhance user experience. I start by gathering user insights, defining the problem, and then iterating on wireframes and prototypes. My process emphasizes accessibility, usability, and a responsive design that works across all devices. Collaboration with clients is key, and I ensure that the design meets both the functional and aesthetic goals of the project.",
  },
  {
    question: "How do you ensure good website performance and SEO?",
    answer:
      "I follow best practices for both SEO and performance optimization to ensure your website ranks well and loads quickly. For SEO, I focus on on-page factors like keyword optimization, clean URL structures, alt text for images, meta tags, and building a proper site hierarchy. For performance, I employ techniques such as lazy loading, code splitting, image compression, and server-side rendering (SSR) with Next.js to ensure lightning-fast load times. I also optimize for mobile responsiveness to deliver the best possible user experience.",
  },
  {
    question: "Do you offer post-launch support?",
    answer:
      "Yes, I provide ongoing maintenance and post-launch support. After the initial launch, I offer services such as bug fixing, performance monitoring, and regular updates to keep the website running smoothly. I also provide guidance on how to manage your site, update content, and ensure it's always up to date with the latest security patches and web standards. My goal is to establish a long-term relationship with my clients to ensure their success even after the project is completed.",
  },
  {
    question: "What’s your process for working with clients?",
    answer:
      "My process begins with understanding your goals and requirements. After an initial consultation, I provide a detailed project plan and timeline. I then move on to wireframing, design, and development, keeping you involved at each step to ensure the project aligns with your vision. I prioritize clear communication and transparency throughout the process. After the site is built, we test it thoroughly, ensuring everything is working as expected before going live. Post-launch, I offer ongoing support and maintenance to keep the site performing at its best.",
  },
  {
    question: "How do you handle project timelines and deadlines?",
    answer:
      "I believe in setting realistic expectations upfront. After an initial consultation, I break down the project into clear milestones with estimated timelines. Regular check-ins and progress updates ensure we're always aligned on deadlines. I understand that sometimes things can change, so I’m flexible and will adjust timelines as needed, but I always strive to deliver on time. If there’s a need for rapid turnaround, I can prioritize tasks to meet urgent deadlines without compromising quality.",
  },
];

const WhyWorkWithMeSection = () => {
  const { sectionRef } = useWhyWorkWithMeAnim();

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <section ref={sectionRef} className="py-24">
      {/* Header */}
      <SectionHeader text="Why Should You Work With Me?" count="04" />

      {/* Main Flex Layout */}
      <div className="container max-w-7xl mx-auto w-[90%] flex flex-col lg:flex-row lg:my-[6.25rem] max-lg:gap-8">
        {/* 5% Social Icons */}
        <div className="flex lg:flex-col gap-4 text-2xl lg:mt-auto lg:w-[5%] w-full justify-start">
          <Link
            href="/"
            className="cursor-pointer p-2 w-fit text-(--foreground) transition-colors duration-500 ease hover:text-(--background) hover:bg-(--foreground)"
          >
            <FaLinkedin className="size-4" />
          </Link>
          <Link
            href="/"
            className="cursor-pointer p-2 w-fit text-(--foreground) transition-colors duration-500 ease hover:text-(--background) hover:bg-(--foreground)"
          >
            <FaGithub className="size-4" />
          </Link>
          <Link
            href="/"
            className="cursor-pointer p-2 w-fit text-(--foreground) transition-colors duration-500 ease hover:text-(--background) hover:bg-(--foreground)"
          >
            <FaTwitter className="size-4" />
          </Link>
        </div>

        {/* 45% Image */}
        <div className="lg:w-[45%] lg:aspect-video w-full">
          <div className="w-full aspect-video rounded-md overflow-hidden shadow-md">
            <img
              src="https://klmnko.de/wp-content/uploads/2025/02/Alexander-mit-Kunde.webp"
              alt="Profile"
              className="w-full h-full object-cover grayscale-100 hover:grayscale-0 transition-all ease duration-500"
            />
          </div>
        </div>

        {/* 50% Content */}
        <div className="lg:w-[50%] w-full grid">
          <div className="lg:max-w-3/5 mt-auto mx-auto space-y-4 lg:space-y-6">
            <h3 className="text-2xl font-semibold">Trust in the expertise</h3>
            <p className="text-gray-200 lg:text-justify">
              I build performant, beautiful, and scalable web experiences with
              clean code and great attention to detail. I care about both the
              product and the people using it.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 lg:mt-20 container max-w-7xl mx-auto w-[90%]">
        {/* FAQ Section */}
        <div className="space-y-4 lg:ml-auto lg:w-[80%]">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-[#E061007A] overflow-hidden shadow-sm"
            >
              <button
                className="w-full cursor-pointer text-left px-4 py-4 max-md:text-sm font-medium uppercase flex justify-between items-center"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>

                {/* Animated Icon */}
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: openIndex === index ? 45 : 0 }} // Rotate on open
                  transition={{ duration: 0.3 }}
                >
                  {openIndex === index ? (
                    <MdRemove className="-rotate-45" />
                  ) : (
                    <MdAdd className="" />
                  )}
                </motion.div>
              </button>

              {/* Animated Answer */}
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="px-4 pl-10 overflow-hidden"
                  >
                    <div className="py-4 text-gray-400 max-md:text-sm">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyWorkWithMeSection;
