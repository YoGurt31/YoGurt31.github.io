import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "../data/socials.js";
import { arrowClasses } from "../styles/classes.js";
import { Section } from "../components/ui/Section.jsx";

export function ConnectSection() {
    return (<Section
        id="connect"
        title="Connect With Me"
        description="Whether you're interested in collaborating, discussing, or just connecting, feel free to reach out."
    >
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {socialLinks
                .filter(({ enabled }) => enabled)
                .map(({ name, username, url, icon: Icon }, index) => {
                    const isEmail = url.startsWith("mailto:");
                    return (<motion.a
                        key={name}
                        href={url}
                        target={isEmail ? undefined : "_blank"}
                        rel={isEmail ? undefined : "noopener noreferrer"}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.45, delay: index * 0.06,
                        }}
                        whileHover={{ y: -3 }}
                        className="group flex min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-surface px-5 py-5 transition-all duration-300 hover:border-primary hover:bg-surface-hover"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/20 text-accent transition-colors duration-300 group-hover:bg-primary/30 group-hover:text-accent-light">
                            <Icon size={23}/>
                        </div>

                        <div className="min-w-0 flex-1">
                            <h3 className="font-heading text-base font-semibold text-foreground">
                                {name}
                            </h3>

                            <p className="mt-1 break-words text-sm text-secondary">
                                {username}
                            </p>
                        </div>

                        <ArrowUpRight size={18} className={arrowClasses}/>
                    </motion.a>);
                })}
        </div>
    </Section>);
}