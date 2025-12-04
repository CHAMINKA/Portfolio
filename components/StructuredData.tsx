import { Project } from "@/lib/types";

interface StructuredDataProps {
  type: "website" | "project";
  project?: Project;
}

export function StructuredData({ type, project }: StructuredDataProps) {
  if (type === "website") {
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Your Name",
      url: "https://your-portfolio.vercel.app",
      sameAs: [
        "https://github.com/yourusername",
        "https://linkedin.com/in/yourusername",
        "https://twitter.com/yourusername",
      ],
      jobTitle: "Full Stack Developer",
      worksFor: {
        "@type": "Organization",
        name: "Freelance",
      },
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    );
  }

  if (type === "project" && project) {
    const projectSchema = {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      image: project.image,
      datePublished: project.date,
      creator: {
        "@type": "Person",
        name: "Your Name",
      },
      keywords: project.tags.join(", "),
      ...(project.liveUrl && { url: project.liveUrl }),
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
    );
  }

  return null;
}

