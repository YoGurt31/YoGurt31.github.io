import { workshopCategories } from "../data/workshop.js";
import { Section } from "../components/ui/Section.jsx";
import { EquipmentPanel } from "../components/equipment/EquipmentPanel.jsx";
import { FabricationShowcase } from "../components/equipment/FabricationShowcase.jsx";

export function WorkshopSection() {
    return (<Section
        id="workshop"
        title="My Workshop"
        description="The tools and equipment I use to design, prototype, fabricate, and build."
    >
        <EquipmentPanel
            categories={workshopCategories}
            distributed
            renderFeature={(category) => category === "fabrication" ? <FabricationShowcase /> : null}
        />
    </Section>);
}