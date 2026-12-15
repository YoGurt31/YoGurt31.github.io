import { ArrowUpRight, Award, FileCheck } from "lucide-react";
import { arrowClasses } from "../../styles/classes.js";

export function CertificationCard({ name, issuer, type, file }) {
    const Icon = type === "Course Certificate" ? FileCheck : Award;
    const certificateUrl = `${import.meta.env.BASE_URL}certifications/${encodeURIComponent(file ?? `${name}.pdf`)}`;
    return (<a
        href={certificateUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${name} certificate (opens in a new tab)`}
        className="group flex h-full min-w-0 flex-col rounded-xl border border-white/10 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-surface-hover"
    >
        <div className="flex items-center justify-between gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/20 text-accent transition-colors duration-300 group-hover:bg-primary/30 group-hover:text-accent-light">
                <Icon size={22}/>
            </div>

            <ArrowUpRight size={18} className={arrowClasses}/>
        </div>

        <h3 className="mt-5 font-heading text-base font-semibold leading-snug text-foreground">
            {name}
        </h3>

        <p className="mt-2 text-sm text-secondary">
            {issuer}
        </p>

        <div className="mt-auto pt-5">
            <div className="border-t border-white/10 pt-4">
                    <span className="text-xs text-secondary">
                        {type}
                    </span>
            </div>
        </div>
    </a>);
}