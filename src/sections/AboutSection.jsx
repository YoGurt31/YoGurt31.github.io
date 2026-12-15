import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, FileText } from "lucide-react";
import { aboutMe } from "../data/about.js";
import { fadeUp } from "../styles/animations.js";
import { arrowClasses } from "../styles/classes.js";
import { Section } from "../components/ui/Section.jsx";

export function AboutSection() {
    const [headshotAvailable, setHeadshotAvailable] = useState(true);
    return (<Section id="about" title="About Me">
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
        >
            <h3 className="mt-5 flex flex-wrap gap-x-3 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
                {aboutMe.roles.map((role) => (<span key={role}>
                            {role}
                    <span className="text-accent">.</span>
                        </span>))}
            </h3>

            <div className="mt-10 grid items-center gap-10 md:grid-cols-[0.75fr_1.25fr] lg:gap-16">
                <div className="mx-auto w-full max-w-[340px]">
                    <div className="relative">
                        <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl"/>

                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-primary/40 bg-surface">
                            {headshotAvailable ? (<img
                                src={aboutMe.headshot}
                                alt="Gurtej Singh"
                                loading="lazy"
                                decoding="async"
                                onError={() => setHeadshotAvailable(false)}
                                className="h-full w-full object-cover object-center"
                            />) : (<div className="flex h-full w-full items-center justify-center p-12">
                                <img src="/logo.svg" alt="GS Logo" className="w-full object-contain"/>
                            </div>)}
                        </div>
                    </div>
                </div>

                <div className="min-w-0">
                    <div className="space-y-5">
                        {aboutMe.biography.map((paragraph) => (<p key={paragraph} className="text-base leading-relaxed text-secondary md:text-lg">
                            {paragraph}
                        </p>))}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
                        {aboutMe.interests.map((interest) => (<span
                            key={interest}
                            className="rounded-md border border-white/10 bg-surface px-3 py-1.5 text-xs text-secondary sm:text-sm"
                        >
                                    {interest}
                                </span>))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                            href={aboutMe.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_0_25px_var(--site-glow)]"
                        >
                            <FileText size={18}/>

                            View Résumé

                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </a>

                        <a
                            href="#connect"
                            className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-surface px-5 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary hover:bg-surface-hover"
                        >
                            Contact Me

                            <ArrowUpRight size={16} className={arrowClasses}/>
                        </a>
                    </div>
                </div>
            </div>
        </motion.div>

        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-14 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3"
        >
            {aboutMe.education.map(({ label, value, icon: Icon }) => (<div key={label} className="flex items-center gap-4 sm:justify-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/20 text-accent">
                    <Icon size={23}/>
                </div>

                <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-secondary">
                        {label}
                    </p>

                    <p className="mt-1.5 font-heading text-base font-semibold text-foreground">
                        {value}
                    </p>
                </div>
            </div>))}
        </motion.div>
    </Section>);
}