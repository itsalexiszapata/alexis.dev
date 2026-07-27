"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

interface ThemeToggleProps {
    lang?: "es" | "en";
}

export default function ThemeToggle({ lang = "es" }: ThemeToggleProps) {
    const { setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="w-10 h-10 rounded-xl border border-zinc-200 dark:border-zinc-700/50" />;
    }

    const toggleTheme = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
    };

    const texts = {
        es: { aria: "Cambiar tema" },
        en: { aria: "Change theme" },
    };

    const t = texts[lang];

    return (
        <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700/50 bg-white/50 dark:bg-[#1e2837]/60 hover:bg-zinc-100 dark:hover:bg-[#1e2837] text-zinc-700 dark:text-zinc-300 transition flex items-center justify-center shadow-sm cursor-pointer"
            aria-label={t.aria}
        >
            {resolvedTheme === "dark" ? (
                <FiSun className="text-lg text-amber-500" />
            ) : (
                <FiMoon className="text-lg text-blue-600" />
            )}
        </button>
    );
}