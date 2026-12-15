import { useState } from "react";
import { motion } from "motion/react";
import { CategoryTabs } from "../ui/CategoryTabs.jsx";
import { EquipmentTable } from "./EquipmentTable.jsx";

export function EquipmentPanel({ categories, distributed = false, renderFeature, }) {
    const [activeCategory, setActiveCategory] = useState(categories[0].id);
    const selectedCategory = categories.find(({ id }) => id === activeCategory) ?? categories[0];
    return (<motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-xl sm:p-6 md:p-8"
    >
        <div className="overflow-hidden rounded-xl border border-white/10 bg-background">
            <CategoryTabs
                categories={categories}
                activeCategory={selectedCategory.id}
                onChange={setActiveCategory}
                distributed={distributed}
            />

            {renderFeature?.(selectedCategory.id)}

            <EquipmentTable items={selectedCategory.items}/>
        </div>
    </motion.div>);
}