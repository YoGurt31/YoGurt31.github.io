import { motion } from "motion/react";
import { fadeUp } from "../../styles/animations.js";
import { sectionClasses } from "../../styles/classes.js";
import { SectionHeading } from "./SectionHeading.jsx";

export function Section({ id, title, description, placeholder = false, children }) {
    return (<section id={id} className={`${sectionClasses}${placeholder ? " min-h-[45vh]" : ""}`}>
        <div className="mx-auto max-w-6xl">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
            >
                <SectionHeading title={title} description={description}/>
            </motion.div>

            {children}
        </div>
    </section>);
}