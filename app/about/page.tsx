import { Metadata } from "next";
import Image from "next/image";
import { Download, Mail } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about my background, skills, and experience as a developer and designer.",
  openGraph: {
    title: "About | Portfolio",
    description:
      "Learn more about my background, skills, and experience as a developer and designer.",
  },
};

export default function AboutPage() {
  return (
    <div className="pt-20 md:pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            About Me
          </h1>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            A passionate developer and designer creating digital experiences
            that matter
          </p>
        </div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="md:col-span-1">
            <div className="relative aspect-square rounded-lg overflow-hidden">
              <Image
                src="/img/Chami.png"
                alt="Chaminka Aththanayaka"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Hello, I&apos;m Chaminka Aththanayaka</h2>
              <p className="text-foreground/80 leading-relaxed mb-4">
                I&apos;m a passionate ICT professional specializing in software development, web development, and project management. With strong technical skills in Java, Kotlin, JavaScript, PHP (Laravel) and hands-on experience using tools like NetBeans, Android Studio, WordPress, and Adobe Creative Suite, I combine creativity with technical expertise to build functional, user-focused digital solutions.
              </p>
              <p className="text-foreground/80 leading-relaxed mb-4">
                I have worked on multiple projects, including WordPress websites, Laravel applications, Java desktop systems, and Android apps. I&apos;m also experienced in handling client requirements, leading development tasks, and managing small to medium-scale projects effectively.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Driven, fast-learning, and goal-oriented, I continue to expand my skill set in full-stack development, UI/UX, and modern frameworks while preparing for professional work in the tech industry.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all"
              >
                <Download className="mr-2" size={20} />
                Download Resume
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 border-2 border-foreground/20 text-foreground rounded-lg font-medium hover:border-primary hover:text-primary transition-all"
              >
                <Mail className="mr-2" size={20} />
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Skills & Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">💻 Software Development</h3>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Java & Kotlin Development
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Desktop Applications (NetBeans)
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  User Management Systems
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Hotel & Attendance Systems
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">🌐 Web Development</h3>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  WordPress (Elementor, Custom Themes)
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Laravel API & Full-stack Development
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  HTML, CSS, JavaScript
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Admin Panels & Dashboards
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">📱 Mobile App Development</h3>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Android Development (Kotlin)
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  API Integration
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Firebase & Location Services
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  UI Creation & UX Design
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">🎨 Graphic Design & Media</h3>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Photoshop, Illustrator, After Effects
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Premiere Pro, Maya
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Branding & UI Design
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Animation & Motion Graphics
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">📋 Project Management</h3>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Google Project Management Principles
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Team Leadership & Coordination
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Planning & Scheduling
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Client Requirements Management
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">🌱 Current Goals</h3>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Full-stack Development (Laravel, React, Node.js)
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  High-quality Android Apps (Kotlin)
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  UI/UX & Animation Skills
                </li>
                <li className="flex items-center before:content-['▹'] before:text-primary before:mr-3">
                  Building a Professional Tech Company
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Career Description</h2>
          <div className="space-y-6 mb-8">
            <p className="text-foreground/80 leading-relaxed">
              I am an emerging Software & Web Developer with a strong foundation in programming, UI design, and application development. My career path is built on a blend of technical expertise and practical project experience.
            </p>
          </div>
          
          <h3 className="text-2xl font-semibold mb-6">Project Experience</h3>
          <div className="space-y-8">
            <div className="border-l-2 border-primary pl-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-xl font-semibold">WordPress Development</h3>
              </div>
              <p className="text-foreground/80">
                Developed multiple WordPress websites using Elementor, custom themes, and plugins. Created functional admin panels, portals, dashboards, and e-commerce features with focus on user experience and performance.
              </p>
            </div>
            <div className="border-l-2 border-primary pl-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-xl font-semibold">Laravel Applications</h3>
              </div>
              <p className="text-foreground/80">
                Built Laravel API and full-stack applications with modern PHP practices. Implemented secure authentication, database management, and RESTful API endpoints for various client projects.
              </p>
            </div>
            <div className="border-l-2 border-primary pl-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-xl font-semibold">Java Desktop Systems</h3>
              </div>
              <p className="text-foreground/80">
                Created user management systems, hotel management systems, attendance systems, and more using Java and NetBeans. Focused on building functional UI and robust business logic.
              </p>
            </div>
            <div className="border-l-2 border-primary pl-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-xl font-semibold">Android Applications</h3>
              </div>
              <p className="text-foreground/80">
                Developed Android apps using Kotlin with Android Studio. Integrated APIs, implemented Firebase services, location services, and created intuitive user interfaces for mobile experiences.
              </p>
            </div>
            <div className="border-l-2 border-primary pl-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-xl font-semibold">Project Management</h3>
              </div>
              <p className="text-foreground/80">
                Served as Project Manager for multiple academic and client projects. Applied Google Project Management principles, handled planning, scheduling, and led development teams to deliver successful outcomes.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

