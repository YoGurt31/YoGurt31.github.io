export function Logo({ size = "h-11 w-11", onClick }) {
    return (<a
        href="#home"
        className="flex shrink-0 items-center"
        aria-label="Gurtej Singh — Home"
        onClick={onClick}
    >
        <img
            src="/logo.svg"
            alt="GS Logo"
            className={`${size} object-contain transition-transform duration-300 hover:scale-110`}
        />
    </a>);
}