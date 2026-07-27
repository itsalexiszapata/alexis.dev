"use client";

import { useState } from "react";
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub, FaPaperPlane, FaCopy, FaCheck, FaFilePdf } from "react-icons/fa6";

interface ContactoProps {
    lang?: "es" | "en";
}

export default function Contacto({ lang = "es" }: ContactoProps) {
    const [copiadoEmail, setCopiadoEmail] = useState(false);
    const [copiadoTel, setCopiadoTel] = useState(false);

    const email = "itsalexiszapata@gmail.com";
    const telefono = "+52 81 1749 1344";
    const numeroWhatsApp = telefono.replace(/\D/g, '');

    const copiarTexto = (texto: string, tipo: "email" | "tel") => {
        navigator.clipboard.writeText(texto);
        if (tipo === "email") {
            setCopiadoEmail(true);
            setTimeout(() => setCopiadoEmail(false), 2000);
        } else {
            setCopiadoTel(true);
            setTimeout(() => setCopiadoTel(false), 2000);
        }
    };

    const t = {
        es: {
            title: "Contacto",
            description: "¿Tienes algún proyecto en mente o quieres ponerte en contacto conmigo? Escríbeme directamente o revisa mis perfiles.",
            phoneLabel: "WhatsApp",
            mailTitle: "Enviar correo",
            mailCopy: "Copiar correo",
            whatsappTitle: "Abrir WhatsApp",
            phoneCopy: "Copiar número",
            cvText: "Currículum",
        },
        en: {
            title: "Contact",
            description: "Do you have a project in mind or want to get in touch with me? Write to me directly or check out my profiles.",
            phoneLabel: "WhatsApp",
            mailTitle: "Send email",
            mailCopy: "Copy email",
            whatsappTitle: "Open WhatsApp",
            phoneCopy: "Copy number",
            cvText: "Resume",
        },
    }[lang];

    return (
        <section id="contacto" className="scroll-mt-24 space-y-8">
            <div className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                <FaEnvelope className="text-blue-500 dark:text-blue-400" />
                <h2>{t.title}</h2>
            </div>

            <div className="group relative border border-zinc-200/80 dark:border-zinc-700/50 bg-white/70 dark:bg-[#111827]/90 backdrop-blur-md rounded-3xl p-8 md:p-10 space-y-6 shadow-xl max-w-2xl mx-auto transition-all duration-300 hover:shadow-2xl hover:border-zinc-300 dark:hover:border-zinc-600 hover:-translate-y-1 overflow-hidden">
                {/* Resplandor superior minimalista estilo Bento Box */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-zinc-400/30 dark:via-zinc-500/30 to-transparent z-10" />

                <p className="text-zinc-600 dark:text-zinc-400 text-sm text-center leading-relaxed">
                    {t.description}
                </p>

                <div className="space-y-4 pt-2">
                    {/* CORREO */}
                    <div className="space-y-2">
                        <label className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                            <FaEnvelope className="text-blue-500 dark:text-blue-400" /> Mail
                        </label>
                        <div className="flex items-center gap-3">
                            <div className="flex-1 bg-zinc-50/60 dark:bg-[#1a2332]/60 border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl px-4 py-3 text-zinc-800 dark:text-zinc-200 text-sm font-mono truncate transition-colors duration-300">
                                {email}
                            </div>
                            <a
                                href={`mailto:${email}`}
                                title={t.mailTitle}
                                className="p-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-600 dark:text-blue-400 rounded-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center shadow-sm"
                            >
                                <FaPaperPlane />
                            </a>
                            <button
                                onClick={() => copiarTexto(email, "email")}
                                title={t.mailCopy}
                                className="p-3 bg-zinc-50/60 dark:bg-[#1a2332]/60 hover:bg-zinc-100 dark:hover:bg-[#202c3f] border border-zinc-200/50 dark:border-zinc-800/80 text-zinc-700 dark:text-zinc-300 rounded-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center relative cursor-pointer shadow-sm"
                            >
                                {copiadoEmail ? <FaCheck className="text-emerald-500 dark:text-emerald-400 transition-transform scale-110" /> : <FaCopy className="transition-transform" />}
                            </button>
                        </div>
                    </div>

                    {/* WHATSAPP */}
                    <div className="space-y-2">
                        <label className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                            <FaWhatsapp className="text-emerald-500 dark:text-emerald-400" /> {t.phoneLabel}
                        </label>
                        <div className="flex items-center gap-3">
                            <div className="flex-1 bg-zinc-50/60 dark:bg-[#1a2332]/60 border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl px-4 py-3 text-zinc-800 dark:text-zinc-200 text-sm font-mono truncate transition-colors duration-300">
                                {telefono}
                            </div>
                            <a
                                href={`https://wa.me/${numeroWhatsApp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={t.whatsappTitle}
                                className="p-3 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center shadow-sm"
                            >
                                <FaWhatsapp />
                            </a>
                            <button
                                onClick={() => copiarTexto(telefono, "tel")}
                                title={t.phoneCopy}
                                className="p-3 bg-zinc-50/60 dark:bg-[#1a2332]/60 hover:bg-zinc-100 dark:hover:bg-[#202c3f] border border-zinc-200/50 dark:border-zinc-800/80 text-zinc-700 dark:text-zinc-300 rounded-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center relative cursor-pointer shadow-sm"
                            >
                                {copiadoTel ? <FaCheck className="text-emerald-500 dark:text-emerald-400 transition-transform scale-110" /> : <FaCopy className="transition-transform" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* REDES Y CV UNIFICADOS */}
                <div className="pt-4 border-t border-zinc-200/50 dark:border-zinc-800/80 flex flex-wrap justify-center gap-3">
                    {/* LinkedIn */}
                    <a
                        href="https://www.linkedin.com/in/alexis-alejandro-zapata"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-2xl bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 border border-[#0A66C2]/30 text-sm font-medium text-[#0A66C2] dark:text-[#38bdf8] transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-sm"
                    >
                        <FaLinkedin className="text-[#0A66C2]" /> LinkedIn
                    </a>
                    
                    {/* GitHub */}
                    <a
                        href="https://github.com/itsalexiszapata"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-2xl bg-zinc-900/10 hover:bg-zinc-900/20 dark:bg-white/10 dark:hover:bg-white/20 border border-zinc-900/30 dark:border-white/30 text-sm font-medium text-zinc-900 dark:text-white transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-sm"
                    >
                        <FaGithub className="text-zinc-900 dark:text-white" /> GitHub
                    </a>
                    
                    {/* CV */}
                    <a
                        href="/Alexis-Alejandro-Zapata-CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-sm font-medium text-emerald-600 dark:text-emerald-400 transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-sm"
                    >
                        <FaFilePdf className="text-lg text-emerald-500" /> {t.cvText}
                    </a>
                </div>
            </div>
        </section>
    );
}