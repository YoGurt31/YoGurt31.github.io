import { motion } from "motion/react";
import { skillCategories } from "../data/skills.js";
import { Section } from "../components/ui/Section.jsx";

export function SkillsSection() {
    return (<Section
        id="skills"
        title="Technical Skills"
        description="The tools, technologies, and disciplines behind my work."
    >
        <div className="mt-12 grid gap-5 md:grid-cols-2">
            {skillCategories.map(({ name, icon: Icon, skills }, index) => (<motion.div
                key={name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                    duration: 0.5, delay: (index % 2) * 0.1,
                }}
                className="group min-w-0 rounded-2xl border border-white/10 bg-surface p-5 transition-colors duration-300 hover:border-primary sm:p-6"
            >
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/20 text-accent transition-colors duration-300 group-hover:bg-primary/30 group-hover:text-accent-light">
                        <Icon size={23}/>
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
                        {name}
                    </h3>
                </div>

                <div className="my-5 h-px bg-white/10"/>

                <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (<span
                        key={skill}
                        className="rounded-md border border-white/10 bg-background px-3 py-1.5 text-xs text-secondary transition-colors duration-200 hover:border-primary/50 hover:text-foreground sm:text-sm"
                    >
                                    {skill}
                                </span>))}
                </div>
            </motion.div>))}
        </div>
    </Section>);
}