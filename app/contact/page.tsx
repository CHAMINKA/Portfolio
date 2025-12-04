import { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with me for project inquiries, collaborations, or just to say hello.",
  openGraph: {
    title: "Contact | Portfolio",
    description:
      "Get in touch with me for project inquiries, collaborations, or just to say hello.",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-20 md:pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Get in Touch
          </h1>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you. Send me a message and I&apos;ll respond as soon as
            possible.
          </p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}

