import Image from "next/image";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">
      <div className="relative aspect-video bg-neutral-800/60">
        {project.image && project.imageType === "logo" ? (
          <div className="flex h-full items-center justify-center">
            <Image
              src={project.image}
              alt={`${project.title} logo`}
              width={96}
              height={96}
              className="size-24 drop-shadow-lg transition duration-300 group-hover:scale-105"
            />
          </div>
        ) : project.image && project.imageType === "chart" ? (
          <a
            href={project.image}
            target="_blank"
            rel="noreferrer"
            title="Open full size"
            className="block h-full bg-white p-2"
          >
            <Image
              src={project.image}
              alt={`${project.title}: results chart`}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-contain p-2 transition duration-300 group-hover:scale-[1.02]"
            />
          </a>
        ) : project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-600">
            <ImageIcon className="size-10" />
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm text-neutral-400">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-neutral-800 px-3 py-1 text-xs text-neutral-300"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="group/link flex items-center gap-2 text-blue-400 hover:underline"
            >
              {/* Pulsing green dot: "this is live, you can use it now" */}
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-green-500" />
              </span>
              {project.liveLabel ?? "Live demo"}
              <ArrowUpRight className="size-3.5 transition group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-neutral-300 hover:text-neutral-50 hover:underline"
            >
              <FaGithub className="size-4" aria-hidden />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}