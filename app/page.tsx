"use client";

import { useState } from "react";
import Link from "next/link";
import {
    SiHtml5, SiCss, SiJavascript, SiReact, SiTailwindcss, SiTypescript,
    SiNodedotjs, SiMysql, SiNextdotjs, SiPostgresql, SiPython,
    SiGit, SiGithub, SiTrmnl, SiNpm, SiVercel, SiDotnet, SiAstro, SiDocker,
    SiFirebase, SiAngular
} from "react-icons/si";
import { FaLinkedin, FaPhone, FaFileArrowDown, FaJava, FaWhatsapp } from "react-icons/fa6";
import { TbBrandReactNative } from "react-icons/tb";
import Proyectos from "./components/Proyectos";
import SobreMi from "./components/SobreMi";
import Contacto from "./components/Contacto";
import { VscCode, VscTools } from "react-icons/vsc";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeToggle from "./components/ThemeToggle";
import { DiMsqlServer } from "react-icons/di";
import { SiSqlite } from "react-icons/si";
import Certificados from "./components/certificados";
import ScrollToTop from "./components/ScrollToTop";

// DICCIONARIO DE IDIOMAS
const translations = {
    es: {
        nav: {
            tecnologias: "Tecnologías",
            proyectos: "Proyectos",
            sobreMi: "Sobre mí",
            certificados: "Certificados",
            contacto: "Contacto",
        },
        hero: {
            available: "Disponible para trabajar",
            greeting: "Hola, soy", // Corregido para que aparezca correctamente en español
            description: "de Monterrey, México. Me especializo en interfaces interactivas, soluciones web modernas y su integración con backend. Motivado por el aprendizaje continuo y el desarrollo de software de calidad.",
            role: "Desarrollador Frontend Junior e Ingeniero en Sistemas Computacionales",
            contact: "Contáctame",
            github: "GitHub",
            linkedin: "LinkedIn",
            whatsapp: "WhatsApp",
            cv: "CV",
        },
        techTitle: "Tecnologías",
        techSubtitle: "Herramientas, frameworks y lenguajes que utilizo para dar vida a las ideas y construir soluciones robustas.",
    },
    en: {
        nav: {
            tecnologias: "Technologies",
            proyectos: "Projects",
            sobreMi: "About me",
            certificados: "Certificates",
            contacto: "Contact",
        },
        hero: {
            available: "Available for work",
            greeting: "Hi, I'm",
            description: "from Monterrey, Mexico. I specialize in interactive interfaces, modern web solutions, and their backend integration. Motivated by continuous learning and quality software development.",
            role: "Junior Frontend Developer & Computer Systems Engineer",
            contact: "Contact me",
            github: "GitHub",
            linkedin: "LinkedIn",
            whatsapp: "WhatsApp",
            cv: "CV",
        },
        techTitle: "Technologies",
        techSubtitle: "Tools, frameworks, and languages I use to bring ideas to life and build robust solutions.",
    },
};

export default function Home() {
    const [lang, setLang] = useState<"es" | "en">("es");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const t = translations[lang];

    const toggleLanguage = () => {
        setLang((prev) => (prev === "es" ? "en" : "es"));
    };

    const categorias = [
        {
            titulo: "Frontend",
            colorTitulo: "text-blue-500 dark:text-blue-400",
            tecnologias: [
                { name: "HTML", icon: <SiHtml5 className="text-[#E34F26]" />, url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
                { name: "CSS", icon: <SiCss className="text-[#1572B6]" />, url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
                { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" />, url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
                { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" />, url: "https://www.typescriptlang.org/" },
                { name: "ReactJS", icon: <SiReact className="text-[#61DAFB]" />, url: "https://react.dev/" },
                { name: "TailwindCSS", icon: <SiTailwindcss className="text-[#38BDF8]" />, url: "https://tailwindcss.com/" },
            ],
        },
        {
            titulo: "Backend",
            colorTitulo: "text-emerald-500 dark:text-emerald-400",
            tecnologias: [
                { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" />, url: "https://www.mysql.com/" },
                { name: "Next.js", icon: <SiNextdotjs className="text-zinc-900 dark:text-white" />, url: "https://nextjs.org/" },
                { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" />, url: "https://www.postgresql.org/" },
                { name: "Python", icon: <SiPython className="text-[#4B8BBE]" />, url: "https://www.python.org/" },
                { name: "SQL Server", icon: <DiMsqlServer className="text-[#4479A1]" />, url: "https://www.microsoft.com/sql-server" },
                { name: "Java", icon: <FaJava className="text-[#ED8B00]" />, url: "https://www.java.com/" },
                { name: ".NET MAUI", icon: <SiDotnet className="text-[#512BD4]" />, url: "https://dotnet.microsoft.com/apps/maui" },
                { name: "SQLite", icon: <SiSqlite className="text-[#4479A1]" />, url: "https://www.sqlite.org/" },
            ],
        },
        {
            titulo: lang === "es" ? "Aprendiendo" : "Learning",
            colorTitulo: "text-amber-500 dark:text-amber-400",
            tecnologias: [
                { name: "Angular", icon: <SiAngular className="text-[#DD0031]" />, url: "https://angular.dev/" },
                { name: "Astro", icon: <SiAstro className="text-[#FF5D01]" />, url: "https://astro.build/" },
                { name: "Docker", icon: <SiDocker className="text-[#2496ED]" />, url: "https://www.docker.com/" },
                { name: "React Native", icon: <TbBrandReactNative className="text-[#61DAFB]" />, url: "https://reactnative.dev/" },
            ],
        },
        {
            titulo: lang === "es" ? "Herramientas" : "Tools",
            colorTitulo: "text-cyan-500 dark:text-cyan-400",
            tecnologias: [
                { name: "Git", icon: <SiGit className="text-[#F05032]" />, url: "https://git-scm.com/" },
                { name: "GitHub", icon: <SiGithub className="text-zinc-900 dark:text-white" />, url: "https://github.com/" },
                { name: "Terminal", icon: <SiTrmnl className="text-zinc-900 dark:text-white" />, url: "https://en.wikipedia.org/wiki/Terminal_emulator" },
                { name: "npm", icon: <SiNpm className="text-[#CB3837]" />, url: "https://www.npmjs.com/" },
                { name: "Vercel", icon: <SiVercel className="text-zinc-900 dark:text-white" />, url: "https://vercel.com/" },
                { name: "Firebase", icon: <SiFirebase className="text-amber-600 dark:text-amber-400" />, url: "https://firebase.google.com/" },
                { name: "Power BI", icon: <div className="text-[#F2C811]">📊</div>, url: "https://www.microsoft.com/es-mx/power-platform/products/power-bi" },
            ],
        },
    ];

    return (
        <div className="min-h-screen font-sans relative transition-colors duration-300">

            {/* HEADER */}
            <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-[#1e2837]/80 border-b border-zinc-200 dark:border-zinc-700/50 transition-colors duration-300">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="#inicio" className="text-zinc-800 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer">
                        <VscCode className="text-3xl" />
                    </Link>

                    {/* DESKTOP NAV */}
                    <nav className="hidden md:flex gap-8 text-base font-medium text-zinc-600 dark:text-zinc-200 items-center">
                        <Link href="#tecnologias" className="hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer">{t.nav.tecnologias}</Link>
                        <Link href="#proyectos" className="hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer">{t.nav.proyectos}</Link>
                        <Link href="#sobre-mi" className="hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer">{t.nav.sobreMi}</Link>
                        <Link href="#certificados" className="hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer">{t.nav.certificados}</Link>
                        <Link href="#contacto" className="hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer">{t.nav.contacto}</Link>

                        {/* BOTÓN CAMBIO DE IDIOMA */}
                        <button
                            onClick={toggleLanguage}
                            className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700/50 bg-white/50 dark:bg-[#1e2837]/60 hover:bg-zinc-100 dark:hover:bg-[#253244] text-xs font-bold text-zinc-700 dark:text-zinc-300 transition flex items-center gap-2 shadow-sm cursor-pointer"
                            aria-label="Cambiar idioma"
                        >
                            <img
                                src={lang === "es" ? "https://flagcdn.com/mx.svg" : "https://flagcdn.com/us.svg"}
                                alt={lang === "es" ? "Bandera de México" : "Bandera de Estados Unidos"}
                                className="w-5 h-3.5 object-cover rounded-sm shadow-xs"
                            />
                            {lang.toUpperCase()}
                        </button>

                        <ThemeToggle lang={lang} />
                    </nav>

                    {/* MOBILE ACTIONS */}
                    <div className="flex md:hidden items-center gap-2">
                        <button
                            onClick={toggleLanguage}
                            className="px-2.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700/50 bg-white/50 dark:bg-[#1e2837]/60 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition flex items-center gap-1.5 shadow-sm cursor-pointer"
                        >
                            <img
                                src={lang === "es" ? "https://flagcdn.com/mx.svg" : "https://flagcdn.com/us.svg"}
                                alt={lang === "es" ? "Bandera de México" : "Bandera de Estados Unidos"}
                                className="w-5 h-3.5 object-cover rounded-sm shadow-xs"
                            />
                            {lang.toUpperCase()}
                        </button>
                        <ThemeToggle lang={lang} />
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700/50 bg-white/50 dark:bg-[#1e2837]/60 text-zinc-700 dark:text-zinc-300 transition shadow-sm cursor-pointer"
                            aria-label="Abrir menú"
                        >
                            {mobileMenuOpen ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
                        </button>
                    </div>
                </div>

                {/* MOBILE DROPDOWN MENU */}
                {mobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-[#121212]/95 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 shadow-xl py-6 px-6 flex flex-col gap-4 transition-colors duration-300">
                        <Link href="#tecnologias" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-zinc-700 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition py-1">{t.nav.tecnologias}</Link>
                        <Link href="#proyectos" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-zinc-700 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition py-1">{t.nav.proyectos}</Link>
                        <Link href="#sobre-mi" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-zinc-700 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition py-1">{t.nav.sobreMi}</Link>
                        <Link href="#certificados" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-zinc-700 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition py-1">{t.nav.certificados}</Link>
                        <Link href="#contacto" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-zinc-700 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition py-1">{t.nav.contacto}</Link>
                    </div>
                )}
            </header>

            <main className="max-w-6xl mx-auto px-6 py-12 space-y-24 relative z-10">

                {/* HERO SECTION */}
                <section id="inicio" className="pt-8 max-w-2xl space-y-4 scroll-mt-24">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700/60 bg-white/60 dark:bg-[#1e2837]/60 shadow-xs backdrop-blur-sm">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            {t.hero.available}
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                        {t.hero.greeting} <span className="text-blue-600 dark:text-blue-400">Alexis Alejandro</span>
                    </h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        <span className="text-amber-600 dark:text-amber-400 font-semibold">{t.hero.role}</span> {t.hero.description}
                    </p>

                    <div className="flex flex-wrap gap-3 pt-2">
                        <a href="mailto:itsalexiszapata@gmail.com" className="px-4 py-2 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium text-sm hover:opacity-90 transition flex items-center gap-2 shadow-sm">
                            {t.hero.contact}
                        </a>
                        <a href="https://github.com/itsalexiszapata" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full border border-zinc-300 dark:border-zinc-700 font-medium text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition flex items-center gap-2">
                            <SiGithub className="text-base" /> {t.hero.github}
                        </a>
                        <a href="https://www.linkedin.com/in/alexis-alejandro-zapata" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full border border-zinc-300 dark:border-zinc-700 font-medium text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition flex items-center gap-2">
                            <FaLinkedin className="text-base text-[#0A66C2]" /> {t.hero.linkedin}
                        </a>
                        <a href="https://wa.me/+528117491344" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full border border-zinc-300 dark:border-zinc-700 font-medium text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition flex items-center gap-2">
                            <FaWhatsapp className="text-xs text-emerald-600 dark:text-emerald-400" /> {t.hero.whatsapp}
                        </a>
                        <a href="/Alexis-Alejandro-Zapata-CV.pdf" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full border border-zinc-300 dark:border-zinc-700 font-medium text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition flex items-center gap-2">
                            <FaFileArrowDown className="text-sm text-blue-600 dark:text-blue-400" /> {t.hero.cv}
                        </a>
                    </div>
                </section>

                {/* SECCIÓN DE TECNOLOGÍAS */}
                <section id="tecnologias" className="scroll-mt-24 space-y-10">
                    <div className="flex flex-col items-center text-center space-y-3">
                        <div className="flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                            <VscTools className="text-blue-500 dark:text-blue-400" />
                            <h2>{t.techTitle}</h2>
                        </div>
                        <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-xl">
                            {t.techSubtitle}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {categorias.map((cat) => (
                            <div
                                key={cat.titulo}
                                className="group relative border border-zinc-200/80 dark:border-zinc-700/50 bg-white/70 dark:bg-[#111827]/90 backdrop-blur-md rounded-3xl p-8 space-y-8 transition-all duration-500 hover:-translate-y-1 overflow-hidden shadow-md"
                            >
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-zinc-400/30 dark:via-zinc-500/30 to-transparent" />

                                <h3 className={`text-2xl font-bold text-center tracking-tight ${cat.colorTitulo}`}>
                                    {cat.titulo}
                                </h3>
                                <div className="grid grid-cols-3 gap-4 justify-items-center">
                                    {cat.tecnologias.map((tech) => (
                                        <a
                                            key={tech.name}
                                            href={tech.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-zinc-50/60 dark:bg-[#1a2332]/60 border border-zinc-200/50 dark:border-zinc-800/80 transition-all duration-300 hover:-translate-y-1 hover:bg-white dark:hover:bg-[#202c3f] hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-lg group/item w-full cursor-pointer"
                                            title={`Visitar la página oficial de ${tech.name}`}
                                        >
                                            <div className="text-3xl transition-transform duration-300 group-hover/item:scale-110">
                                                {tech.icon}
                                            </div>
                                            <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 tracking-wide group-hover/item:text-zinc-900 dark:group-hover/item:text-zinc-200 transition-colors text-center">
                                                {tech.name}
                                            </span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* SECCIÓN DE PROYECTOS */}
                <Proyectos lang={lang} />

                {/* SECCIÓN SOBRE MÍ */}
                <SobreMi lang={lang} />

                {/* SECCIÓN CERTIFICADOS */}
                <div id="certificados" className="scroll-mt-24">
                    <Certificados lang={lang} />
                </div>

                {/* SECCIÓN CONTACTO */}
                <Contacto lang={lang} />

            </main>

            {/* FOOTER */}
            <footer className="border-t border-zinc-200 dark:border-zinc-800 mt-28 py-10 text-sm text-zinc-600 dark:text-zinc-400 relative z-10 bg-white/50 dark:bg-[#111827] transition-colors duration-300">
                <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    
                    {/* Copyright y nombre */}
                    <div className="flex items-center gap-2">
                        <span>Alexis Alejandro Zapata</span>
                        <span>•</span>
                        <span>© 2026</span>
                    </div>

                    {/* Enlaces externos con flecha */}
                    <div className="flex flex-wrap items-center gap-6">
                        <a 
                            href="https://github.com/itsalexiszapata" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-zinc-900 dark:hover:text-white transition flex items-center gap-1"
                        >
                            GitHub <span className="text-xs">↗</span>
                        </a>
                        <a 
                            href="https://www.linkedin.com/in/alexis-alejandro-zapata" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-zinc-900 dark:hover:text-white transition flex items-center gap-1"
                        >
                            LinkedIn <span className="text-xs">↗</span>
                        </a>
                        <a 
                            href="mailto:itsalexiszapata@gmail.com" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-zinc-900 dark:hover:text-white transition flex items-center gap-1"
                        >
                            Email <span className="text-xs">↗</span>
                        </a>
                        <a 
                            href="https://wa.me/+528117491344" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-zinc-900 dark:hover:text-white transition flex items-center gap-1"
                        >
                            WhatsApp <span className="text-xs">↗</span>
                        </a>
                    </div>

                </div>
            </footer>
            
            <ScrollToTop />
        </div>
    );
}