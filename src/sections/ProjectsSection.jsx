import { useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, FolderPlus } from "lucide-react";
import { projectCategories, projects } from "../data/projects.js";
import { Section } from "../components/ui/Section.jsx";
import { ProjectCard } from "../components/cards/ProjectCard.jsx";
import { UpcomingProjectCard } from "../components/cards/UpcomingProjectCard.jsx";
import { useProjectCarousel } from "../hooks/useProjectCarousel.js";

export function ProjectsSection() {
    const [activeCategory, setActiveCategory] = useState("all");
    const { carouselRef, canScrollLeft, canScrollRight, scrollProjects } = useProjectCarousel(activeCategory);

    const filteredProjects = projects.filter(
        (project) =>
            activeCategory === "all" ||
            project.categories.includes(activeCategory)
    );

    const showUpcoming =
        activeCategory === "all" &&
        projects.length < 3;

    return (
        <Section
            id="projects"
            title="Projects"
            description="From concept to creation — a collection of my engineering, design, and development projects."
        >
            <motion.div
                initial={{opacity: 0, y: 25}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.1}}
                transition={{duration: 0.6, delay: 0.1}}
                className="mt-12"
            >
                <div className="flex flex-wrap gap-2">
                    {projectCategories.map((category) => {
                        const Icon = category.icon;
                        const active = category.id === activeCategory;

                        return (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setActiveCategory(category.id)}
                                aria-pressed={active}
                                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                    active
                                        ? "border-primary/50 bg-primary/10 text-foreground"
                                        : "border-white/10 bg-surface text-secondary hover:border-primary/40 hover:text-foreground"
                                }`}
                            >
                                <Icon
                                    size={17}
                                    className={active ? "text-accent" : ""}
                                />

                                {category.name}
                            </button>
                        );
                    })}
                </div>

                <div className="mb-5 mt-8 flex items-center justify-between gap-4">
                    <p className="text-sm text-secondary">
                        {filteredProjects.length}{" "}
                        {filteredProjects.length === 1
                            ? "Project"
                            : "Projects"}
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => scrollProjects(-1)}
                            disabled={!canScrollLeft}
                            aria-label="Previous project"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-surface text-foreground transition-all hover:border-primary hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-foreground"
                        >
                            <ChevronLeft size={21}/>
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollProjects(1)}
                            disabled={!canScrollRight}
                            aria-label="Next project"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-surface text-foreground transition-all hover:border-primary hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-foreground"
                        >
                            <ChevronRight size={21}/>
                        </button>
                    </div>
                </div>

                <div
                    ref={carouselRef}
                    className="relative flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="w-full shrink-0 snap-start snap-always sm:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]"
                        >
                            <ProjectCard project={project}/>
                        </div>
                    ))}

                    {showUpcoming && (
                        <div className="w-full shrink-0 snap-start snap-always sm:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]">
                            <UpcomingProjectCard/>
                        </div>
                    )}
                </div>

                {filteredProjects.length === 0 && !showUpcoming && (
                    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-surface/50 px-6 py-12 text-center">
                        <FolderPlus
                            size={40}
                            strokeWidth={1.25}
                            className="text-secondary"
                        />

                        <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                            No Projects Yet
                        </h3>

                        <p className="mt-2 text-sm text-secondary">
                            Projects in this category are coming soon.
                        </p>

                        <button
                            type="button"
                            onClick={() => setActiveCategory("all")}
                            className="mt-5 cursor-pointer text-sm font-medium text-accent transition-colors hover:text-foreground"
                        >
                            View All Projects
                        </button>
                    </div>
                )}
            </motion.div>
        </Section>
    );
}