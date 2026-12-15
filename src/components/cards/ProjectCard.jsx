import { useState } from "react";
import { ArrowUpRight, FolderPlus } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectCategories, projectStatuses } from "../../data/projects.js";

export function ProjectCard({project}) {
    const [imageAvailable, setImageAvailable] = useState(true);

    const status = projectStatuses[project.status] || projectStatuses.planned;

    const categories = projectCategories.filter(
        (category) => project.categories.includes(category.id)
    );

    const ProjectIcon = categories[0]?.icon || FolderPlus;

    return (
        <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-surface transition-colors duration-300 hover:border-primary">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-background">
                {project.image && imageAvailable ? (
                    <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageAvailable(false)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3">
                        <ProjectIcon
                            size={48}
                            strokeWidth={1.25}
                            className="text-secondary"
                        />

                        <span className="text-xs uppercase tracking-widest text-secondary">
                            {project.status === "planned"
                                ? "Concept / Planning"
                                : "Project Preview"}
                        </span>
                    </div>
                )}

                <div className="absolute right-3 top-3 rounded-lg bg-background/90 p-1 backdrop-blur-sm">
                    <span
                        className={`flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs font-medium ${status.style}`}
                    >
                        <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`}/>

                        {status.name}
                    </span>
                </div>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                        <span
                            key={category.id}
                            className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-accent"
                        >
                            {category.name}
                        </span>
                    ))}
                </div>

                <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
                    {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-secondary">
                    {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies?.map((technology) => (
                        <span
                            key={technology}
                            className="rounded-md border border-white/10 bg-background px-2.5 py-1 text-xs text-secondary"
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                        {project.page ? (
                            <a
                                href={project.page}
                                className="flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                            >
                                View Project

                                <ArrowUpRight size={16}/>
                            </a>
                        ) : project.website ? (
                            <a
                                href={project.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                            >
                                Visit Website

                                <ArrowUpRight size={16}/>
                            </a>
                        ) : (
                            <span className="text-xs text-secondary">
                                Project documentation coming soon
                            </span>
                        )}

                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} GitHub repository`}
                                className="ml-auto flex items-center gap-2 text-sm text-secondary transition-colors hover:text-foreground"
                            >
                                <FaGithub size={18}/>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}