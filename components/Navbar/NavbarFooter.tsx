import Link from "next/link"
import { Logo } from "./Logo"

function NavbarFooter() {

    return (
        <footer className="border-t-[3px] border-ink bg-ink text-on-dark">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
                <Logo inverted />
                <p className="label-mono opacity-70">
                    © 2026 Workblok
                </p>
            </div>
        </footer>
    )
}

export default NavbarFooter