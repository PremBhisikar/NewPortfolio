import FadeInUp from "@/components/ui/FadeInUp";

export default function ProjectHeader() {
  return (
    <header className="lg:w-1/2 lg:mr-auto">
      <FadeInUp>
        <h1 className="text-[clamp(2rem,calc(0.9312rem+4.7vw),4.75rem)] lg:text-[clamp(2.2rem,calc(0.5571rem+5.2571vw),4.5rem)] font-[590]">
          Project
        </h1>
      </FadeInUp>
      <FadeInUp delay={0.2}>
        <p className="text-[#5d5d5d] max-md:mt-[5%] mt-6 mb-[.9rem] leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident
          cumque sequi vitae in natus dicta itaque cum? Dolorem officiis, ab
          eaque recusandae,{" "}
          <strong>
            obcaecati minus sed non deserunt, in numquam est optio sit
          </strong>{" "}
          rerum? Repudiandae beatae ipsa nulla debitis suscipit modi?
        </p>
      </FadeInUp>
    </header>
  );
}
