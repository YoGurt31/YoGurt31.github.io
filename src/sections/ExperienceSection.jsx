import { useState } from "react";
import { motion } from "motion/react";
import { experienceCategories, experiences } from "../data/experience.js";
import { ExperienceCard } from "../components/cards/ExperienceCard.jsx";
import { Section } from "../components/ui/Section.jsx";
import { CategoryTabs } from "../components/ui/CategoryTabs.jsx";

export function ExperienceSection() {
    const [activeCategory, setActiveCategory] = useState("professional");

    const selectedCategory = experienceCategories.find(
        (category) => category.id === activeCategory
    );

    const selectedExperiences = experiences[activeCategory];

    return (
        <Section
            id="experience"
            title="Experience"
            description="My professional journey, technical leadership, and academic development."
        >
            <motion.div
                initial={{opacity: 0, y: 25}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.1}}
                transition={{duration: 0.6, delay: 0.1}}
                className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-xl sm:p-6 md:p-8"
            >
                <div className="overflow-hidden rounded-xl border border-white/10 bg-background">
                    <CategoryTabs
                        categories={experienceCategories}
                        activeCategory={activeCategory}
                        onChange={setActiveCategory}
                        label="Experience categories"
                    />

                    <div className="p-4 sm:p-6 md:p-8">
                        <div
                            key={activeCategory}
                            className="relative ml-2 space-y-6 border-l border-primary/40 pl-5 sm:ml-3 sm:pl-8"
                        >
                            {selectedExperiences.map((experience, index) => (
                                <motion.div
                                    key={`${experience.organization}-${experience.title}`}
                                    initial={{opacity: 0, y: 15}}
                                    animate={{opacity: 1, y: 0}}
                                    transition={{
                                        duration: 0.35,
                                        delay: index * 0.08,
                                    }}
                                    className="relative"
                                >
                                    <div className="absolute -left-[27px] top-8 h-3 w-3 rounded-full border-2 border-primary bg-background sm:-left-[39px]"/>

                                    <ExperienceCard
                                        experience={experience}
                                        icon={selectedCategory.icon}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </Section>
    );
}