"use client";

import React from "react";
import { useNav, type TabId } from "@/lib/navigation";

interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  download?: string;
}

const socialLinks: SocialLink[] = [
  {
    id: "footer-github",
    label: "GitHub",
    href: "https://github.com/Krithik0908",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    id: "footer-linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/krithiksaravanan090802/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    id: "footer-email",
    label: "Email",
    href: "mailto:krithiksaravanan0902@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "footer-resume",
    label: "Resume",
    href: "/resume.pdf",
    download: "Krithik_S_Resume.pdf",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

const navItems: { label: string; id: TabId }[] = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Certifications", id: "certifications" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const { setActiveTab } = useNav();

  const handleNav = (id: TabId) => {
    setActiveTab(id);
    window.scrollTo({ top: 0 });
  };

  return (
    <footer
      className="border-t border-white/8 bg-bg/75 backdrop-blur-xl"
      aria-label="Site footer"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div>
            <p className="font-display text-xl font-bold text-text-primary">
              Krithik S
            </p>
            <p className="text-text-secondary text-sm font-mono mt-1">
              Software Engineer · AI builder · Chennai, India
            </p>
            <a
              href="mailto:krithiksaravanan0902@gmail.com"
              className="text-text-secondary text-xs font-mono mt-1 block hover:text-accent transition-colors"
            >
              krithiksaravanan0902@gmail.com
            </a>
          </div>



          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                id={link.id}
                href={link.href}
                target={link.href.startsWith("mailto") || link.href.startsWith("/") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") || link.href.startsWith("/") ? undefined : "noopener noreferrer"}
                aria-label={link.label}
                download={link.download}
                className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all duration-200"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-text-secondary text-xs font-mono">
            © {year} Krithik S. All rights reserved.
          </p>
          <p className="text-text-secondary text-xs font-mono">
            Designed & Built by <span className="text-accent">Krithik S</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
