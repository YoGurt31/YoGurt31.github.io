import { Logo } from "../ui/Logo.jsx";

export function Footer() {
    return (<footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
            <Logo size="h-12 w-12"/>

            <p className="text-right text-sm text-muted">
                © {new Date().getFullYear()} Gurtej Singh
            </p>
        </div>
    </footer>);
}