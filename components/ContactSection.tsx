import { PortableText } from "@portabletext/react";
import { Github, Linkedin, Mail } from "lucide-react";

import type { ContactSectionBlock } from "@/types/blocks";

const iconMap = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
};

type ContactType = keyof typeof iconMap;

// Hover colour is CSS; Tailwind's `hover:` only applies on devices that can
// hover, so touch screens don't get stuck in a hover state. The footer is
// dark in both themes, so these use fixed light-on-dark colours.
const ContactLink = ({
  href,
  label,
  type,
}: {
  href: string;
  label: string;
  type: ContactType;
}) => {
  const Icon = iconMap[type];
  const primary = type === "email";

  return (
    <a
      href={href}
      target={type !== "email" ? "_blank" : undefined}
      rel="noopener noreferrer"
      className={`flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-medium transition-[opacity,border-color] duration-200 ${
        primary
          ? "bg-zinc-100 text-zinc-950 hover:opacity-90"
          : "border border-white/15 text-zinc-100 hover:border-white/40"
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
};

export const ContactSection = ({
  heading,
  intro,
  email,
  githubUrl,
  linkedinUrl,
}: ContactSectionBlock) => {
  return (
    <section
      id="contact"
      className="flex flex-col items-center gap-6 py-4 text-center md:items-start md:text-left"
    >
      {heading && (
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          {heading}
        </h2>
      )}
      {intro && intro.length > 0 && (
        <div className="max-w-xl space-y-2 text-base leading-relaxed text-zinc-300 [&_a]:underline">
          <PortableText value={intro} />
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-3 md:justify-start">
        {email && (
          <ContactLink href={`mailto:${email}`} label="Email" type="email" />
        )}
        {linkedinUrl && (
          <ContactLink href={linkedinUrl} label="LinkedIn" type="linkedin" />
        )}
        {githubUrl && (
          <ContactLink href={githubUrl} label="GitHub" type="github" />
        )}
      </div>
    </section>
  );
};
