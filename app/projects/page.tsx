import { Metadata } from "next";
import { ProjectsGrid } from "@/components/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore my portfolio of projects including web applications, mobile apps, and design work.",
  openGraph: {
    title: "Projects | Portfolio",
    description:
      "Explore my portfolio of projects including web applications, mobile apps, and design work.",
  },
};

export default function ProjectsPage() {
  return (
    <div className="pt-20 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Projects
          </h1>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            A collection of projects I&apos;ve worked on, showcasing my skills
            and experience across different domains.
          </p>
        </div>
        <ProjectsGrid />
      </div>
    </div>
  );
}

