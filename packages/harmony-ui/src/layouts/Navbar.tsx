import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Menu, Moon, Sun, X } from "lucide-react";
import { useDarkMode } from "../../../docs/src/hooks/useDarkMode";
import { cn } from "../utils/cn";


interface NavItem {
    label: string;
    href: string;
}

const navItems: NavItem[] = [
    { label: "Components", href: "#components" },
    { label: "Documentation", href: "#docs" },
    { label: "Templates", href: "#templates" },
    { label: "Showcase", href: "#showcase" },
];

export const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { isDarkMode, toggleTheme } = useDarkMode();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-[50] transition-all duration-300",
                scrolled ? "pt-4" : "pt-6"
            )}
        >
            <div className="max-w-7xl mx-auto px-6">
                <div
                    className={cn(
                        "flex items-center justify-between rounded-2xl border border-neutral-200 bg-neutral-50/80 backdrop-blur-xl px-4 py-3 transition-all",
                        scrolled ? "shadow-lg shadow-neutral-900/10" : "shadow-none"
                    )}
                >
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-10 h-10 flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-10 h-10">
                                <rect x="4" y="4" width="56" height="56" rx="16" className="fill-neutral-900 dark:fill-neutral-50" />
                                <rect x="18" y="16" width="8" height="32" rx="4" className="fill-neutral-50 dark:fill-neutral-900" />
                                <rect x="38" y="16" width="8" height="32" rx="4" className="fill-neutral-50 dark:fill-neutral-900" />
                                <rect x="18" y="28" width="28" height="8" rx="4" className="fill-neutral-50 dark:fill-neutral-900" />
                            </svg>
                        </div>
                        <div className="leading-none">
                            <div className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-semibold">
                                Harmony
                            </div>
                            <div className="text-lg font-black tracking-tight text-neutral-900">
                                UI Library
                            </div>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-neutral-600">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="hover:text-neutral-900 transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <button
                            onClick={toggleTheme}
                            className="h-10 w-10 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 hover:text-neutral-900 transition-colors flex items-center justify-center"
                            aria-label="Toggle Theme"
                        >
                            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-10 w-10 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 hover:text-neutral-900 transition-colors flex items-center justify-center"
                        >
                            <Github size={18} />
                        </a>
                        <button className="px-5 py-2.5 bg-neutral-900 text-neutral-50 rounded-xl font-bold text-sm hover:scale-[1.03] transition-transform active:scale-95">
                            Get Started
                        </button>
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden h-10 w-10 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-900 flex items-center justify-center"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="absolute top-full left-6 right-6 mt-4 p-5 bg-neutral-50 rounded-2xl border border-neutral-200 shadow-2xl md:hidden z-[60]"
                    >
                        <div className="flex flex-col gap-3">
                            {navItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-base font-semibold text-neutral-700 hover:text-neutral-900 px-4 py-3 rounded-xl hover:bg-neutral-100 transition-all"
                                >
                                    {item.label}
                                </a>
                            ))}
                            <div className="h-px bg-neutral-200 my-1" />
                            <button
                                onClick={toggleTheme}
                                className="flex items-center justify-between px-4 py-3 rounded-xl border border-neutral-200 font-semibold"
                            >
                                {isDarkMode ? "Light Mode" : "Dark Mode"}
                                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                            <button className="w-full py-3 bg-neutral-900 text-neutral-50 rounded-xl font-bold text-base">
                                Get Started
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
