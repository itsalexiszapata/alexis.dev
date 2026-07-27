"use client";

import { VscWorkspaceTrusted } from "react-icons/vsc";
import { FiExternalLink } from "react-icons/fi";

interface CertificadosProps {
    lang?: "es" | "en";
}

export default function Certificados({ lang = "es" }: CertificadosProps) {
    const t = {
        es: {
            title: "Certificados",
            description: "Cursos y certificaciones que validan mis conocimientos y continuo aprendizaje técnico.",
            inProgress: "En curso",
            active: "Activo",
            verified: "Verificado",
            viewCertificate: "Ver certificado",
            inProcess: "En proceso",
        },
        en: {
            title: "Certificates",
            description: "Courses and certifications that validate my knowledge and continuous technical learning.",
            inProgress: "In progress",
            active: "Active",
            verified: "Verified",
            viewCertificate: "View certificate",
            inProcess: "In process",
        },
    }[lang];

    const listaCertificados = [
        {
            titulo: "Power BI",
            institucion: "Santander Open Academy",
            imagen: "/images/certificados/power-bi.png",
            enlace: "/images/certificados/power-bi.pdf" 
        },
        {
            titulo: "Curso con Python: desarrollo inteligente con IA",
            institucion: "Santander Open Academy",
            imagen: "/images/certificados/curso-gratuito-de-Python-e-IA-con-certificacion-oficial.webp",
            enlace: "#",
            enCurso: true
        },
        {
            titulo: "Inglés TOEIC Bridge B1",
            institucion: "Certificación Oficial",
            imagen: "/images/certificados/toeic-bridge.jpg",
            enlace: "#",
            enCurso: true
        }
    ];

    return (
        <section className="space-y-10">
            <div className="flex flex-col items-center text-center space-y-3">
                <div className="flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                    <VscWorkspaceTrusted className="text-blue-500 dark:text-blue-400" />
                    <h2>{t.title}</h2>
                </div>
                <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-xl">
                    {t.description}
                </p>
            </div>

            {/* Contenedor adaptado con Flexbox para centrar elementos huérfanos/impares en pantallas grandes */}
            <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-10 p-4">
                {listaCertificados.map((cert, index) => (
                    <div
                        key={index}
                        className="group relative w-full md:w-[calc(50%-1.25rem)] max-w-sm border border-zinc-200/80 dark:border-zinc-700/50 bg-white/70 dark:bg-[#111827]/90 backdrop-blur-md rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-2"
                        style={{
                            boxShadow: `
                                0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)
                            `
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = `
                                0 0 10px 2px rgba(59, 130, 246, 0.5),  /* Resplandor azul medio (blue-500) */
                                0 0 30px 10px rgba(59, 130, 246, 0.3), /* Resplandor azul difuso */
                                0 0 60px 20px rgba(37, 99, 235, 0.2)   /* Resplandor azul profundo externo */
                            `;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = `
                                0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)
                            `;
                        }}
                    >
                        {/* Resplandor superior minimalista estilo Bento Box */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-zinc-400/30 dark:via-zinc-500/30 to-transparent z-10" />

                        <div>
                            <div className="w-full h-52 bg-zinc-900 overflow-hidden relative border-b border-zinc-200/50 dark:border-zinc-800/80 flex items-center justify-center">
                                <img
                                    src={cert.imagen}
                                    alt={cert.titulo}
                                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-500"
                                />
                                {cert.enCurso && (
                                    <div className="absolute top-3 right-3 bg-amber-500/90 text-zinc-950 font-bold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm shadow-md">
                                        {t.inProgress}
                                    </div>
                                )}
                            </div>

                            <div className="p-7 space-y-2">
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {cert.titulo}
                                </h3>
                                <p className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 tracking-wide uppercase">
                                    {cert.institucion}
                                </p>
                            </div>
                        </div>

                        <div className="px-7 pb-6 pt-2 border-t border-zinc-200/50 dark:border-zinc-800/80 flex items-center justify-between text-sm font-medium">
                            <span className="text-xs text-zinc-400 dark:text-zinc-500">
                                {cert.enCurso ? t.active : t.verified}
                            </span>
                            {!cert.enCurso ? (
                                <a
                                    href={cert.enlace}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition"
                                >
                                    <FiExternalLink className="text-base" /> {t.viewCertificate}
                                </a>
                            ) : (
                                <span className="text-xs text-amber-500 font-medium">{t.inProcess}</span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}