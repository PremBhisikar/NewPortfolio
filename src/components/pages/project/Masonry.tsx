"use client";

import { motion, AnimatePresence } from "framer-motion";
import useLoadImages from "@/hooks/useLoadImages";
import ProjectCard from "@/components/pages/project/Card";

const projects = [
  {
    id: 1,
    title: "Project One",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ruffbau.webp",
    tags: ["Design", "UX/UI", "Branding"],
  },
  {
    id: 2,
    title: "Project Two",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ev-rent.webp",
    tags: ["Web Development", "React", "JavaScript"],
  },
  {
    id: 3,
    title: "Project Three",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-rapid.webp",
    tags: ["Photography", "Nature", "Landscape"],
  },
  {
    id: 4,
    title: "Project Four",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ruffbau.webp",
    tags: ["Art", "Illustration", "Graphics"],
  },
  {
    id: 5,
    title: "Project Five",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ev-rent.webp",
    tags: ["Marketing", "SEO", "Content"],
  },
  {
    id: 6,
    title: "Project Six",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-rapid.webp",
    tags: ["App Development", "Mobile", "UI/UX"],
  },
  {
    id: 7,
    title: "Project Seven",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ruffbau.webp",
    tags: ["Photography", "Travel", "Adventure"],
  },
  {
    id: 8,
    title: "Project Eight",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ev-rent.webp",
    tags: ["Video Editing", "Content Creation", "Vlogging"],
  },
  {
    id: 9,
    title: "Project Nine",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-rapid.webp",
    tags: ["3D Modeling", "Animation", "Graphics"],
  },
  {
    id: 10,
    title: "Project Ten",
    image:
      "https://klmnko.de/wp-content/uploads/2025/02/projekte-bg-ruffbau.webp",
    tags: ["Social Media", "Strategy", "Brand"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger delay for children
      delayChildren: 0.5, // Delay before starting staggered animations
    },
  },
};

export default function Masonry() {
  const { imagesLoaded } = useLoadImages({
    images: projects.map((project) => project.image),
  });

  return (
    <AnimatePresence>
      {projects.length > 0 && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="grid md:grid-cols-2 gap-[max(1.5rem,1.25vw)] md:[&>*:nth-child(3n+1)>*>*>*:nth-child(2)]:aspect-[4/3] md:[&>*:nth-child(3n+2)>*>*>*:nth-child(2)]:aspect-video md:[&>*:nth-child(3n+3)>*>*>*:nth-child(2)]:aspect-[1.5]"
        >
          {projects.map((project, idx) => {
            const aspectRatioClass =
              idx % 3 === 0
                ? "aspect-[4/3]"
                : idx % 3 === 1
                ? "aspect-video"
                : "aspect-[1.5]";

            const label =
              idx % 3 === 0 ? "4:3" : idx % 3 === 1 ? "16:9" : "1.5";

            let resolution = "";
            if (idx % 3 === 0) {
              resolution = "400/400"; // 4:3 aspect ratio
            } else if (idx % 3 === 1) {
              resolution = "600/400"; // 16:9 aspect ratio
            } else {
              resolution = "800/533"; // 1.5 aspect ratio
            }
            const imageUrl = `https://picsum.photos/${resolution}?grayscale`;

            return (
              <ProjectCard
                key={project.id}
                {...{
                  ...project,
                  aspectRatioClass,
                  imageLoaded: imagesLoaded[idx],
                }}
              />
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
