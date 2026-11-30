import Link from "next/link";

import { FeaturedProjectCard } from "@/components/Projects";
import { projects } from "@/lib/projects";

export default function FeaturedProjectPage() {
  const project = projects[0];

  if (!project) return null;

  return (
    <main className="min-h-screen bg-[#05060a] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/#projects"
          scroll={false}
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
        >
          <span aria-hidden="true">&#8592;</span>
          Back to projects
        </Link>
        <FeaturedProjectCard project={project} />
      </div>
    </main>
  );
}
