import { setupCategories } from "../data/setup.js";
import { Section } from "../components/ui/Section.jsx";
import { EquipmentPanel } from "../components/equipment/EquipmentPanel.jsx";

export function SetupSection() {
    return (<Section id="setup" title="My Setup" description="The hardware powering my software.">
        <EquipmentPanel categories={setupCategories}/>
    </Section>);
}