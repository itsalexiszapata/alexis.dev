"use client";

import { FaUser } from "react-icons/fa6";
import { HiAcademicCap } from "react-icons/hi2";

interface SobreMiProps {
    lang?: "es" | "en";
}

export default function SobreMi({ lang = "es" }: SobreMiProps) {
    const t = {
        es: {
            title: "Más Sobre mí",
            greeting: "¡Hola de nuevo! Soy un",
            role: "Desarrollador Frontend Junior y Backend",
            description: "enfocado en construir experiencias web eficientes, escalables y con un diseño limpio. Me encanta transformar ideas complejas en interfaces intuitivas y funcionales, asegurando también una sólida lógica del lado del servidor.",
            experience: "He trabajado con tecnologías tanto del lado del cliente como del servidor, lo que me permite entender el ciclo de vida completo de una aplicación y adaptarme rápidamente a nuevos retos tecnológicos, aplicando metodologías ágiles como",
            agileMethod: "Scrum",
            agileMethodSuffix: "para potenciar la eficiencia en equipo.",
            academicTitle: "Trayectoria Académica",
            period: "2022 – PRESENTE",
            degree: "Ingeniería en Sistemas Computacionales",
            specialty: "Especialidad en Ciberseguridad",
            institution: "Instituto Tecnológico de Nuevo León",
            academicDesc1: "A lo largo de la carrera he desarrollado bases sólidas en desarrollo de software, abarcando desde la programación orientada a objetos (Java, Python), bases de datos y estructuras de datos, hasta arquitecturas web modernas.",
            academicDesc2: "Me especializo en el ecosistema web actual utilizando tecnologías como",
            techStack: "React, Next.js, TypeScript y Node.js",
            techStackSuffix: ", integrando buenas prácticas y un enfoque modular en cada proyecto.",
        },
        en: {
            title: "More About me",
            greeting: "Hello again! I'm a",
            role: "Junior Frontend & Backend Developer",
            description: "focused on building efficient, scalable web experiences with clean design. I love transforming complex ideas into intuitive and functional interfaces, while also ensuring robust server-side logic.",
            experience: "I've worked with both client-side and server-side technologies, which allows me to understand the complete lifecycle of an application and quickly adapt to new technological challenges, applying agile methodologies like",
            agileMethod: "Scrum",
            agileMethodSuffix: "to boost team efficiency.",
            academicTitle: "Academic Background",
            period: "2022 – PRESENT",
            degree: "Computer Systems Engineering",
            specialty: "Cybersecurity Specialty",
            institution: "Instituto Tecnológico de Nuevo León",
            academicDesc1: "Throughout my career, I've developed solid foundations in software development, covering object-oriented programming (Java, Python), databases and data structures, to modern web architectures.",
            academicDesc2: "I specialize in the current web ecosystem using technologies like",
            techStack: "React, Next.js, TypeScript and Node.js",
            techStackSuffix: ", integrating best practices and a modular approach in every project.",
        },
    }[lang];

    return (
        <section id="sobre-mi" className="scroll-mt-24 space-y-8">
            <div className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                <FaUser className="text-blue-500 dark:text-blue-400" />
                <h2>{t.title}</h2>
            </div>

            <div className="group relative border border-zinc-200/80 dark:border-zinc-700/50 bg-white/70 dark:bg-[#111827]/90 backdrop-blur-md rounded-3xl p-8 md:p-10 space-y-8 shadow-xl transition-all duration-300 hover:shadow-2xl hover:border-zinc-300 dark:hover:border-zinc-600 hover:-translate-y-1 overflow-hidden">
                {/* Resplandor superior minimalista estilo Bento Box */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-zinc-400/30 dark:via-zinc-500/30 to-transparent z-10" />

                <div className="space-y-4 text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    <p className="text-base md:text-lg">
                        {t.greeting} <span className="text-amber-500 dark:text-amber-400 font-semibold">{t.role}</span> {t.description}
                    </p>
                    <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400">
                        {t.experience} <span className="font-semibold text-zinc-700 dark:text-zinc-200">{t.agileMethod}</span> {t.agileMethodSuffix}
                    </p>
                </div>

                {/* SECCIÓN DE TRAYECTORIA ACADÉMICA */}
                <div className="border-t border-zinc-200/50 dark:border-zinc-800/80 pt-8 space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-500 dark:text-blue-400">
                            <HiAcademicCap className="text-xl" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                            {t.academicTitle}
                        </h3>
                    </div>

                    <div className="relative pl-6 md:pl-8 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-4">
                        {/* Indicador de línea temporal */}
                        <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 dark:bg-blue-400 ring-4 ring-white dark:ring-[#111827]" />

                        <div className="text-xs font-mono font-semibold tracking-wider text-blue-500 dark:text-blue-400">
                            {t.period}
                        </div>

                        <div className="space-y-1">
                            <h4 className="text-xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                                {t.degree}
                            </h4>
                            <p className="text-base font-semibold text-blue-500 dark:text-blue-400">
                                {t.specialty}
                            </p>
                            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300 pt-0.5">
                                {t.institution}
                            </p>
                        </div>

                        <div className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed space-y-3 pt-1 bg-zinc-50/60 dark:bg-[#1a2332]/60 border border-zinc-200/50 dark:border-zinc-800/80 p-5 rounded-2xl">
                            <p>
                                {t.academicDesc1}
                            </p>
                            <p>
                                {t.academicDesc2} <span className="font-medium text-zinc-700 dark:text-zinc-200">{t.techStack}</span>{t.techStackSuffix}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}