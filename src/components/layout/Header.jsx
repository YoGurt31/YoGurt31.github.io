import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "../../data/navigation.js";
import { Logo } from "../ui/Logo.jsx";

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    return (<header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-xl">
        <nav
            aria-label="Main navigation"
            className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5"
        >
            <Logo onClick={closeMenu}/>

            <div className="hidden items-center gap-5 lg:flex xl:gap-7">
                {navigation.map(({ name, href }) => (<a
                    key={href}
                    href={href}
                    className="whitespace-nowrap text-[13px] text-secondary transition-colors duration-300 hover:text-foreground xl:text-sm"
                >
                    {name}
                </a>))}
            </div>

            <button
                type="button"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-foreground transition-colors hover:bg-surface lg:hidden"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
            >
                {menuOpen ? <X size={22}/> : <Menu size={22}/>}
            </button>
        </nav>

        {menuOpen && (<nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="max-h-[calc(100dvh-85px)] overflow-y-auto border-t border-white/10 bg-background px-6 py-4 lg:hidden"
        >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
                {navigation.map(({ name, href }) => (<a
                    key={href}
                    href={href}
                    onClick={closeMenu}
                    className="rounded-lg px-4 py-3 text-sm text-secondary transition-colors hover:bg-surface hover:text-foreground"
                >
                    {name}
                </a>))}
            </div>
        </nav>)}
    </header>);
}