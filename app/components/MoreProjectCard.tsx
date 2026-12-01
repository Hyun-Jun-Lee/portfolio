"use client";

import { useId, useState, type ReactNode } from "react";
import { ArrowUpRight } from "./Icons";
import type { Language } from "../lib/i18n";
import { translate } from "../lib/i18n";

interface MoreProjectCardProps {
  project: {
    period: string;
    name: string;
    description: string;
    website: string | null;
    github: string | null;
  };
  language: Language;
  children: ReactNode;
}

export function MoreProjectCard({ project, language, children }: MoreProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = useId();

  return (
    <article className="mb-5 inline-flex w-full break-inside-avoid flex-col rounded-xl border border-white/10 bg-surface align-top transition-[border-color,background-color] duration-150 hover:border-white/25 hover:bg-surface-mid">
      <div className="px-6 pt-6">
        <span className="block font-mono text-[13px] text-silver">{project.period}</span>
        <h3 className="mt-5 text-lg font-medium text-white">{translate(language, project.name)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-silver">{translate(language, project.description)}</p>
      </div>

      {(project.website || project.github) && (
        <div className="flex gap-5 px-6 pt-5">
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-green transition-colors duration-150 hover:text-green-active"
            >
              Visit <ArrowUpRight size={14} weight="regular" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-green transition-colors duration-150 hover:text-green-active"
            >
              GitHub <ArrowUpRight size={14} weight="regular" />
            </a>
          )}
        </div>
      )}

      <button
        type="button"
        className="mt-auto cursor-pointer px-6 pb-6 pt-5 text-left text-sm text-silver transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-green"
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        {translate(language, isExpanded ? "접기" : "자세히 보기")}
      </button>

      {isExpanded && (
        <div id={detailsId} className="border-t border-white/10 px-6 pb-6 pt-5">
          {children}
        </div>
      )}
    </article>
  );
}
