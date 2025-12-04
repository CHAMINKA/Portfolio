import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Calendar, User } from "lucide-react";
import { projects } from "@/lib/data";
import { ProjectGallery } from "@/components/ProjectGallery";
import { StructuredData } from "@/components/StructuredData";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Portfolio`,
      description: project.description,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <StructuredData type="project" project={project} />
      <div className="pt-20 md:pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/projects"
          className="inline-flex items-center text-foreground/70 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="mr-2" size={20} />
          Back to Projects
        </Link>

        {/* Hero Image */}
        <div className="relative aspect-video rounded-lg overflow-hidden mb-8">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          />
        </div>

        {/* Project Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {project.title}
          </h1>
          <p className="text-xl text-foreground/70 mb-6">
            {project.description}
          </p>

          {/* Project Meta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center">
              <User className="mr-3 text-primary" size={20} />
              <div>
                <div className="text-sm text-foreground/60">Role</div>
                <div className="font-medium">{project.role}</div>
              </div>
            </div>
            <div className="flex items-center">
              <Calendar className="mr-3 text-primary" size={20} />
              <div>
                <div className="text-sm text-foreground/60">Timeline</div>
                <div className="font-medium">{project.timeline}</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="text-sm text-foreground/60">Category</div>
              <div className="font-medium ml-3">{project.category}</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all"
              >
                <ExternalLink className="mr-2" size={20} />
                View Live
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 border-2 border-foreground/20 text-foreground rounded-lg font-medium hover:border-primary hover:text-primary transition-all"
              >
                <Github className="mr-2" size={20} />
                View Code
              </a>
            )}
          </div>
        </div>

        {/* Long Description */}
        {project.longDescription && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <p className="text-foreground/80 leading-relaxed">
              {project.longDescription}
            </p>
          </section>
        )}

        {/* Challenges & Solutions */}
        {(project.challenges || project.solutions) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {project.challenges && (
              <section>
                <h2 className="text-2xl font-bold mb-4">Challenges</h2>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, index) => (
                    <li
                      key={index}
                      className="flex items-start before:content-['▹'] before:text-primary before:mr-3 before:mt-1"
                    >
                      <span className="text-foreground/80">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {project.solutions && (
              <section>
                <h2 className="text-2xl font-bold mb-4">Solutions</h2>
                <ul className="space-y-3">
                  {project.solutions.map((solution, index) => (
                    <li
                      key={index}
                      className="flex items-start before:content-['▹'] before:text-primary before:mr-3 before:mt-1"
                    >
                      <span className="text-foreground/80">{solution}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {/* Tech Stack */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-foreground/5 border border-foreground/10 rounded-lg text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Gallery */}
        {project.images && project.images.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Gallery</h2>
            <ProjectGallery images={project.images} />
          </section>
        )}
      </div>
    </div>
    </>
  );
}

