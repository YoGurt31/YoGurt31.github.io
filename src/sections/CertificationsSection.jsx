import { useState } from "react";
import { motion } from "motion/react";
import { Award } from "lucide-react";
import { certificationCategories, certifications } from "../data/certifications.js";
import { Section } from "../components/ui/Section.jsx";
import { CategoryTabs } from "../components/ui/CategoryTabs.jsx";
import { CertificationCard } from "../components/cards/CertificationCard.jsx";

export function CertificationsSection() {
    const [activeCategory, setActiveCategory] = useState("general");
    const visibleCertifications = certifications.filter(({ category }) => activeCategory === "general" || category === activeCategory);
    return (<Section
        id="certifications"
        title="Certifications"
        description="Certifications and credentials earned throughout my engineering journey."
    >
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-xl sm:p-6 md:p-8"
        >
            <div className="overflow-hidden rounded-xl border border-white/10 bg-background">
                <CategoryTabs
                    categories={certificationCategories}
                    activeCategory={activeCategory}
                    onChange={setActiveCategory}
                    label="Certification categories"
                    distributed
                />

                {visibleCertifications.length > 0 ? (<div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
                    {visibleCertifications.map((certificate) => (<CertificationCard key={`${certificate.issuer}-${certificate.name}`} {...certificate}/>))}
                </div>) : (<div className="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
                    <Award size={32} className="text-muted"/>

                    <p className="text-sm text-secondary">
                        No credentials in this category yet.
                    </p>
                </div>)}
            </div>
        </motion.div>
    </Section>);
}