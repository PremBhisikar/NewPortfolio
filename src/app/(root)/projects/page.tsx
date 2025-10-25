import { Metadata } from "next";
import ProjectHeader from "@/components/pages/project/Header";
import Divider from "@/components/ui/Divider";
import Masonry from "@/components/pages/project/Masonry";

export const metadata: Metadata = {
  title: "Projects - Prem's Portfolio",
  description:
    "Browse through a collection of Prem's latest projects, showcasing design, development, and innovation across various industries.",
};

export default function Projects() {
  return (
    <>
      <section className="bg-white min-h-screen py-[6rem] lg:pb-36">
        <div className="container max-w-7xl mx-auto w-[90%]">
          <ProjectHeader />

          <div className="my-16">
            <Divider />
          </div>

          <Masonry />
        </div>
      </section>
    </>
  );
}
