export function EquipmentImage({ name, image, scale = 1, className = "", hover = false, }) {
    return (<img
        src={image}
        alt={name}
        loading="lazy"
        decoding="async"
        style={{ transform: `scale(${scale})` }}
        className={`object-contain ${className}${hover ? " transition-transform duration-300 group-hover:scale-105" : ""}`}
    />);
}