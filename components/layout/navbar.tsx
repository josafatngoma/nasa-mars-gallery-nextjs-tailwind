import Link from "next/link";
import Slide from "./slide";

export default function Navbar() {
    return(
        <header className="relative bg-[#000000af] text-white">
            <nav className="flex items-center justify-between px-12 h-20">
                <Link href="/" className="text-4xl font-medium">UniverseEx</Link>

                <div>
                    <button type="button" className="text-white cursor-pointer bg-gradient-to-r from-teal-400 via-teal-500 to-teal-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-teal-300 dark:focus:ring-teal-800 shadow-lg shadow-teal-500/50 dark:shadow-lg dark:shadow-teal-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">
                        SUBSCREVER
                    </button>
                </div>
            </nav>
        </header>
    )
}