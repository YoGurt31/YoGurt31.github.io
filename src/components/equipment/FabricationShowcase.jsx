import { fabricationPrinter, fabricationAccessories } from "../../data/workshop.js";
import { EquipmentImage } from "./EquipmentImage.jsx";

export function FabricationShowcase() {
    return (<div className="border-b border-white/10 p-6 md:p-8">
        <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
            <div className="flex items-center justify-center">
                <EquipmentImage {...fabricationPrinter} className="max-h-72 w-full"/>
            </div>

            <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                    Digital Fabrication
                </p>

                <h3 className="font-heading text-3xl font-bold text-foreground">
                    {fabricationPrinter.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-secondary">
                    {fabricationPrinter.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {fabricationPrinter.tags.map((tag) => (<span
                        key={tag}
                        className="rounded-md border border-white/10 bg-surface px-3 py-1.5 text-xs text-secondary"
                    >
                                {tag}
                            </span>))}
                </div>
            </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {fabricationAccessories.map((accessory) => (<div
                key={accessory.name}
                className="group rounded-xl border border-white/10 bg-surface p-4 transition-colors hover:border-primary"
            >
                <div className="flex h-36 items-center justify-center overflow-hidden">
                    <EquipmentImage {...accessory} className="h-full w-full" hover/>
                </div>

                <h4 className="mt-4 font-heading font-semibold text-foreground">
                    {accessory.name}
                </h4>

                <p className="mt-2 text-xs leading-relaxed text-secondary">
                    {accessory.description}
                </p>
            </div>))}
        </div>
    </div>);
}