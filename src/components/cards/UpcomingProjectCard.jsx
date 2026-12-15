import { FolderPlus } from "lucide-react";

export function UpcomingProjectCard() {
    return (
        <div className="flex h-full min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-background/50 p-8 text-center">
            <FolderPlus
                size={42}
                strokeWidth={1.25}
                className="text-secondary"
            />

            <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                More Projects Coming Soon
            </h3>
        </div>
    );
}