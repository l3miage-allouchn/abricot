import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Tag from "@/components/ui/Tag";
import UserIcon from "@/components/ui/UserIcon";
import { getDisplayName } from "@/lib/format";
import type { Project } from "@/types/api";

type ProjectCardProps = {
  project: Project;
  doneCount: number;
  totalCount: number;
};

// Carte d'un projet : description, progression des tâches et équipe
export default function ProjectCard({ project, doneCount, totalCount }: ProjectCardProps) {
  const progress = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);
  const teamSize = project.members.length + 1;

  return (
    // relative + lien étiré (after:absolute) : toute la carte est cliquable, avec un seul lien
    <article className="relative flex h-full flex-col gap-8 rounded-[10px] border border-grey-200 bg-white px-[34px] py-[30px] focus-within:outline-2 focus-within:outline-brand-dark hover:border-grey-400">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg text-grey-800">
          <Link
            href={`/projects/${project.id}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.name}
          </Link>
        </h2>
        {project.description && (
          <p className="line-clamp-3 text-sm text-grey-600">{project.description}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 text-xs text-grey-600">
        <div className="flex justify-between">
          <span>Progression</span>
          <span>{progress}%</span>
        </div>
        {/* role="progressbar" : la progression est lue par les lecteurs d'écran */}
        <div
          role="progressbar"
          aria-label={`Progression du projet ${project.name}`}
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-[7px] overflow-hidden rounded-full bg-grey-200"
        >
          <div className="h-full rounded-full bg-brand" style={{ width: `${progress}%` }} />
        </div>
        <p>
          {doneCount}/{totalCount} tâches terminées
        </p>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <p className="flex items-center gap-2 text-xs text-grey-600">
          <Icon name="team" size={14} />
          Équipe ({teamSize})
        </p>
        <div className="flex flex-wrap items-center gap-1">
          <UserIcon user={project.owner} highlighted />
          <Tag color="brand">Propriétaire</Tag>
          <span className="sr-only">: {getDisplayName(project.owner)}</span>
          {project.members.map((member) => (
            <UserIcon key={member.id} user={member.user} labelled />
          ))}
        </div>
      </div>
    </article>
  );
}
