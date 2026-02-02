"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-md border-b border-white/10 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-xl">X</div>
                    <span className="font-black text-white italic tracking-tighter text-xl">XYZ TICKETS</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link href="/" className={`text-sm font-bold uppercase tracking-widest transition-colors ${pathname === '/' ? 'text-indigo-400' : 'text-zinc-400 hover:text-white'}`}>Movies</Link>
                    <Link href="/theatres" className={`text-sm font-bold uppercase tracking-widest transition-colors ${pathname === '/theatres' ? 'text-indigo-400' : 'text-zinc-400 hover:text-white'}`}>Theatres</Link>
                    <Link href="#" className="text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">Offers</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-bold rounded-full transition-all border border-white/10">
                        Login
                    </Link>
                    <Link href="/register" className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-full transition-all shadow-lg shadow-indigo-600/20">
                        Join
                    </Link>
                </div>
            </div>
        </nav>
    );
}
