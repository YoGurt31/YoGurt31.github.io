export function EquipmentTable({ items }) {
    return (<div className="min-w-0 divide-y divide-white/10 px-4 py-2 sm:px-6 sm:py-3">
        {items.map(({ type, brand, model }) => (<div
            key={`${type}-${brand}-${model}`}
            className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[minmax(110px,0.8fr)_minmax(90px,0.7fr)_minmax(0,1.7fr)] sm:items-center sm:gap-4"
        >
                    <span className="text-sm font-medium text-foreground">
                        {type}
                    </span>

            <span className="text-sm text-secondary">
                        {brand}
                    </span>

            <span className="text-sm font-medium text-foreground sm:text-right">
                        {model}
                    </span>
        </div>))}
    </div>);
}