import { useState } from "react";

function ExperienceLogo({ experience, icon: Icon }) {
    const [imageAvailable, setImageAvailable] = useState(true);

    return (
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white p-2 sm:h-20 sm:w-20">
            {imageAvailable && experience.logo ? (
                <img
                    src={experience.logo}
                    alt={`${experience.organization} logo`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageAvailable(false)}
                    style={{
                        transform: `scale(${experience.scale || 1})`,
                    }}
                    className="h-full w-full object-contain"
                />
            ) : (
                <Icon
                    size={32}
                    className="text-primary"
                />
            )}
        </div>
    );
}

export function ExperienceCard({ experience, icon: Icon }) {
    return (
        <article className="group min-w-0 rounded-xl border border-white/10 bg-surface p-5 transition-colors duration-300 hover:border-primary sm:p-6">
            <div className="flex items-start gap-4 sm:gap-5">
                <ExperienceLogo
                    experience={experience}
                    icon={Icon}
                />

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                        <h3 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
                            {experience.title}
                        </h3>

                        {experience.date && (
                            <span className="text-xs font-medium text-secondary sm:text-sm">
                                {experience.date}
                            </span>
                        )}
                    </div>

                    <p className="mt-1 text-sm font-medium text-accent sm:text-base">
                        {experience.organization}
                    </p>

                    {experience.location && (
                        <p className="mt-1 text-xs text-secondary sm:text-sm">
                            {experience.location}
                        </p>
                    )}
                </div>
            </div>

            {experience.description && (
                <p className="mt-5 text-sm leading-relaxed text-secondary sm:text-base">
                    {experience.description}
                </p>
            )}

            {experience.skills?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                    {experience.skills.map((skill) => (
                        <span
                            key={skill}
                            className="rounded-md border border-white/10 bg-background px-3 py-1.5 text-xs text-secondary sm:text-sm"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            )}

            {experience.coursework?.length > 0 && (
                <div className="mt-6 border-t border-white/10 pt-5">
                    <h4 className="font-heading text-base font-semibold text-foreground">
                        Relevant Coursework
                    </h4>

                    <div className="mt-5 space-y-5">
                        {experience.coursework.map((group) => (
                            <div key={group.title}>
                                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-secondary">
                                    {group.title}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {group.courses.map((course) => (
                                        <span
                                            key={course}
                                            className="rounded-md border border-white/10 bg-background px-3 py-1.5 text-xs text-secondary sm:text-sm"
                                        >
                                            {course}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </article>
    );
}