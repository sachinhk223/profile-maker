"use client";

import { Linkedin, Mail } from "lucide-react";
import { profileData } from "@/data/profile";

export function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-secondary/40 border-t border-border/40 py-12 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <span className="text-sm font-bold tracking-tight text-foreground">{profileData.name}</span>
          <p className="text-xs text-muted-foreground">
            Development Engineer - System Software
          </p>
        </div>

        {/* Footer Navigation */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-muted-foreground">
          {["#home", "#about", "#experience", "#skills", "#contact"].map((link) => (
            <a
              key={link}
              href={link}
              onClick={(e) => handleScrollTo(e, link)}
              className="hover:text-foreground transition-colors uppercase tracking-wider"
            >
              {link.replace("#", "")}
            </a>
          ))}
        </div>

        {/* Socials / Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3 text-xs text-muted-foreground">
          <div className="flex gap-4">
            <a
              href={`mailto:${profileData.contact.email}`}
              className="hover:text-foreground transition-colors"
              title="Email"
            >
              <Mail className="size-4" />
            </a>
            <a
              href={profileData.contact.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="size-4" />
            </a>
          </div>
          <span>
            &copy; 2026 {profileData.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
