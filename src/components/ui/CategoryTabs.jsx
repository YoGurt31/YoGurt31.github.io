export function CategoryTabs({ categories, activeCategory, onChange, distributed = false, label = "Equipment categories", }) {
    const layout = distributed ? "grid grid-cols-2 gap-2 md:grid-cols-4" : "flex flex-wrap items-center gap-2 sm:gap-3";
    const buttonLayout = distributed ? "min-w-0 justify-center gap-2 px-2 text-center" : "shrink-0 gap-3 px-4";
    return (<div
        role="group"
        aria-label={label}
        className={`${layout} border-b border-white/10 bg-white/[0.04] p-3 sm:p-4`}
    >
        {categories.map(({ id, name, icon: Icon }) => {
            const active = id === activeCategory;
            return (<button
                key={id}
                type="button"
                onClick={() => onChange(id)}
                aria-pressed={active}
                className={`flex cursor-pointer items-center rounded-lg border py-3 text-sm font-medium transition-all duration-200 ${buttonLayout} ${active ? "border-white/10 bg-surface text-foreground shadow-sm" : "border-transparent text-secondary hover:bg-white/5 hover:text-foreground"}`}
            >
                <Icon size={17} className={`shrink-0 ${active ? "text-accent" : ""}`}/>

                <span>{name}</span>
            </button>);
        })}
    </div>);
}