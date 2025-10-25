import { motion } from "framer-motion";
import FadeInUp from "@/components/ui/FadeInUp";

type Project = {
  id: number;
  title: string;
  image: string;
  tags: string[];
};

type Props = Project & {
  aspectRatioClass: "aspect-[4/3]" | "aspect-video" | "aspect-[1.5]";
  imageLoaded: boolean;
};

export default function ProjectCard({
  title,
  image,
  tags,
  imageLoaded,
  aspectRatioClass,
}: Props) {
  return (
    <div className="relative space-y-4 lg:cursor-[url('/arrow-up-right-64x64.png'),auto]">
      <FadeInUp amount={0.1}>
        <div className="relative space-y-4">
          <h2 className="text-xl md:text-[1.5625rem] font-[590]">{title}</h2>
          <div
            className={`relative aspect-[4/3] md:${aspectRatioClass} bg-gray-200 overflow-hidden rounded 2xl:rounded-md group ${
              !imageLoaded ? "animate-pulse" : ""
            }`}
          >
            <motion.img
              initial={{ scale: 1.1, opacity: 0 }}
              whileInView={{
                scale: imageLoaded ? 1 : 1.1, // Scale down after load
                opacity: imageLoaded ? 1 : 0, // Fade in after load
              }}
              viewport={{ once: true }}
              loading="lazy"
              src={image}
              className="absolute top-0 left-0 w-full h-full group-hover:scale-110 origin-center transition-transform duration-500 ease object-cover object-center rounded 2xl:rounded-md"
              alt={title}
            />
          </div>

          {tags?.length > 0 && (
            <div className="flex flex-wrap gap-4">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="p-[0.875em] max-md:text-sm rounded bg-[#f8f8f8] text-gray-700 leading-none"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </FadeInUp>
    </div>
  );
}
