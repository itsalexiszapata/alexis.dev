import { SiGithub } from "react-icons/si";
import { FiExternalLink } from "react-icons/fi";
import { VscCode } from "react-icons/vsc";

interface ProyectosProps {
    lang?: "es" | "en";
}

export default function Proyectos({ lang = "es" }: ProyectosProps) {
    // Textos estáticos traducidos para la sección
    const t = {
        es: {
            tituloPrincipal: "Proyectos",
            subtituloPrincipal: "Explora algunos de los trabajos y aplicaciones web que he desarrollado recientemente.",
            tituloOtros: "Otros Proyectos",
            subtituloOtros: "Más herramientas y aplicaciones secundarias creadas para experimentar y seguir aprendiendo.",
            codigo: "Código",
            demo: "Demo"
        },
        en: {
            tituloPrincipal: "Projects",
            subtituloPrincipal: "Explore some of the works and web applications I have recently developed.",
            tituloOtros: "Other Projects",
            subtituloOtros: "More tools and secondary applications built for experimentation and continuous learning.",
            codigo: "Code",
            demo: "Demo"
        }
    };

    const currentText = t[lang] || t.es;

    const listaProyectos = [
        {
            titulo: "AstroCut",
            descripcion: {
                es: "AstroCut es una herramienta web interactiva orientada al procesamiento de imágenes que permite eliminar fondos de forma automática mediante Inteligencia Artificial directamente en el navegador. Desarrollada con un enfoque de alto rendimiento, combina una interfaz fluida con controles avanzados de edición, recorte y efectos visuales.",
                en: "AstroCut is an interactive web tool for image processing that allows you to automatically remove backgrounds using Artificial Intelligence directly in the browser. Developed with a high-performance focus, it combines a fluid interface with advanced editing, cropping, and visual effects controls."
            },
            tags: ["#Astro", "#React", "#TypeScript", "#TailwindCSS"],
            imagen: "/images/astrocut.png",
            github: "https://github.com/itsalexiszapata/astrocut",
            demo: "https://astrocut.vercel.app/"
        },
        {
            titulo: "Springfield Dex - Enciclopedia Interactiva",
            descripcion: {
                es: "Enciclopedia web interactiva del universo de Los Simpson repleta de referencias a la serie. Permite explorar personajes, episodios y locaciones icónicas, e incluye divertidos minijuegos, curiosidades y easter eggs ocultos con un diseño retro adaptado.",
                en: "Interactive web encyclopedia of The Simpsons universe packed with references to the show. It allows exploring iconic characters, episodes, and locations, including fun mini-games, trivia, and hidden easter eggs with a tailored retro design."
            },
            tags: ["#Next.js", "#TailwindCSS", "#TypeScript", "#React"],
            imagen: "/images/springfield-dex.png",
            github: "https://github.com/itsalexiszapata/springfield-dex",
            demo: "https://springfield-dex.vercel.app/"
        },
        {
            titulo: "GeoPulse - Descubrimiento de Eventos",
            descripcion: {
                es: "Plataforma web interactiva para explorar eventos, conciertos y festivales en tiempo real sobre un mapa dinámico. Incluye filtros por categoría, guardado de favoritos y sincronización con Google Calendar.",
                en: "Interactive web platform to explore events, concerts, and festivals in real-time on a dynamic map. Includes category filters, favorites saving, and Google Calendar synchronization."
            },
            tags: ["#Next.js", "#TailwindCSS", "#Leaflet", "#TypeScript", "#Zustand", "#Shadcn"],
            imagen: "/images/geo-pulse.png",
            github: "https://github.com/itsalexiszapata/geo-pulse",
            demo: "https://geo-pulse-one.vercel.app/"
        },
    ];

    const otrosProyectos = [
        {
            titulo: "Cine Match",
            descripcion: {
                es: "Plataforma interactiva para descubrir películas, ofreciendo recomendaciones personalizadas y una experiencia de usuario fluida.",
                en: "Interactive platform to discover movies, offering personalized recommendations and a smooth user experience."
            },
            tags: ["#React", "#TailwindCSS", "#FramerMotion"],
            imagen: "/images/cine-match.png",
            github: "https://github.com/itsalexiszapata/cine-match",
            demo: "https://cine-match-iota.vercel.app/"
        },
        {
            titulo: "Couleurs",
            descripcion: {
                es: "Aplicación para generar y gestionar paletas de colores, ofreciendo herramientas creativas para diseñadores y desarrolladores.",
                en: "Application to generate and manage color palettes, offering creative tools for designers and developers."
            },
            tags: ["#React", "#TailwindCSS", "#Typescript", "#FramerMotion"],
            imagen: "/images/couleurs.png",
            github: "https://github.com/itsalexiszapata/couleurs",
            demo: "https://itsalexiszapata.github.io/couleurs/"
        }
    ];

    // Estilo base compartido para todas las tarjetas
    const cardBaseClass = "w-full md:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.7rem)] max-w-sm group relative border border-zinc-200/80 dark:border-zinc-700/50 bg-white/70 dark:bg-[#111827]/90 backdrop-blur-md rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-2";
    const cardShadowStyle = {
        boxShadow: `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)`
    };

    // Configuración de efectos hover personalizados al pasar el cursor
    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>, titulo: string) => {
        if (titulo.includes("GeoPulse")) {
            e.currentTarget.style.boxShadow = `0 0 15px 3px rgba(12, 172, 50, 0.6), 0 0 35px 12px rgba(2, 113, 32, 0.4)`;
            e.currentTarget.style.borderColor = "rgba(51, 228, 74, 0.8)";
        }
        else if (titulo.includes("Springfield Dex")) {
            e.currentTarget.style.boxShadow = `0 0 15px 3px rgba(250, 204, 21, 0.7), 0 0 35px 12px rgba(234, 179, 8, 0.4)`;
            e.currentTarget.style.borderColor = "rgba(234, 179, 8, 0.8)";
        }
        else if (titulo.includes("Cine Match")) {
            e.currentTarget.style.boxShadow = `0 0 15px 3px rgba(168, 85, 247, 0.6), 0 0 35px 12px rgba(168, 85, 247, 0.4)`;
            e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.8)";
        }
        else if (titulo.includes("Couleurs")) {
            e.currentTarget.style.boxShadow = `0 0 15px 3px rgba(236, 72, 153, 0.6), 0 0 35px 12px rgba(236, 72, 153, 0.4)`;
            e.currentTarget.style.borderColor = "rgba(236, 72, 153, 0.8)";
        }
        else if (titulo.includes("AstroCut")) {
            e.currentTarget.style.boxShadow = `0 0 15px 3px rgba(255, 255, 255, 0.6), 0 0 35px 12px rgba(255, 255, 255, 0.4)`;
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.8)";
        }
        else {
            e.currentTarget.style.boxShadow = `0 0 10px 2px rgba(59, 130, 246, 0.5), 0 0 30px 10px rgba(59, 130, 246, 0.3)`;
        }
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        e.currentTarget.style.boxShadow = `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)`;
        e.currentTarget.style.borderColor = "";
    };

    const getHoverColor = (titulo: string) => {
        if (titulo.includes("GeoPulse")) return "group-hover:text-green-600 dark:group-hover:text-green-400";
        if (titulo.includes("Springfield Dex")) return "group-hover:text-yellow-600 dark:group-hover:text-yellow-400";
        if (titulo.includes("Cine Match")) return "group-hover:text-purple-600 dark:group-hover:text-purple-400";
        if (titulo.includes("Couleurs")) return "group-hover:text-pink-600 dark:group-hover:text-pink-400";
        if (titulo.includes("AstroCut")) return "group-hover:text-cyan-600 dark:group-hover:text-cyan-400";
        return "group-hover:text-blue-600 dark:group-hover:text-blue-400";
    };

    const getLinkHoverColor = (titulo: string) => {
        if (titulo.includes("GeoPulse")) return "group-hover:text-green-600 dark:group-hover:text-green-400";
        if (titulo.includes("Springfield Dex")) return "group-hover:text-yellow-600 dark:group-hover:text-yellow-400";
        if (titulo.includes("Cine Match")) return "group-hover:text-purple-600 dark:group-hover:text-purple-400";
        if (titulo.includes("Couleurs")) return "group-hover:text-pink-600 dark:group-hover:text-pink-400";
        if (titulo.includes("AstroCut")) return "group-hover:text-cyan-600 dark:group-hover:text-cyan-400";
        return "group-hover:text-blue-600 dark:group-hover:text-blue-400";
    };

    return (
        <div className="space-y-20">
            {/* SECCIÓN PRINCIPAL DE PROYECTOS */}
            <section id="proyectos" className="scroll-mt-24 space-y-10">
                <div className="flex flex-col items-center text-center space-y-3">
                    <div className="flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                        <VscCode className="text-blue-500 dark:text-blue-400" />
                        <h2>{currentText.tituloPrincipal}</h2>
                    </div>
                    <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-xl">
                        {currentText.subtituloPrincipal}
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-10 p-4">
                    {listaProyectos.map((proyecto, index) => {
                        const isSimpsons = proyecto.titulo.includes("Springfield Dex");
                        const hoverColorClass = getHoverColor(proyecto.titulo);
                        const linkHoverColorClass = getLinkHoverColor(proyecto.titulo);

                        return (
                            <div
                                key={index}
                                className={`${cardBaseClass} ${isSimpsons ? "hover:bg-yellow-50/90 dark:hover:bg-[#1f1a10]/95" : ""
                                    }`}
                                style={cardShadowStyle}
                                onMouseEnter={(e) => handleMouseEnter(e, proyecto.titulo)}
                                onMouseLeave={handleMouseLeave}
                            >
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-zinc-400/30 dark:via-zinc-500/30 to-transparent z-10" />

                                <div>
                                    <div className="w-full h-64 bg-zinc-100 dark:bg-zinc-950 overflow-hidden relative">
                                        <img
                                            src={proyecto.imagen}
                                            alt={proyecto.titulo}
                                            className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-500"
                                        />
                                    </div>

                                    <div className="p-7 space-y-3">
                                        <h3 className={`text-xl font-bold tracking-tight transition-colors ${hoverColorClass}`}>
                                            {proyecto.titulo}
                                        </h3>
                                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                            {proyecto.descripcion[lang] || proyecto.descripcion.es}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-0">
                                    <div className="px-7 pb-6 flex items-center justify-between border-t border-zinc-200/50 dark:border-zinc-800/80 pt-5 text-sm font-medium">
                                        {proyecto.github && (
                                            <a
                                                href={proyecto.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 text-zinc-700 dark:text-zinc-200 transition ${linkHoverColorClass}`}
                                            >
                                                <SiGithub className="text-lg" /> {currentText.codigo}
                                            </a>
                                        )}
                                        {proyecto.demo && (
                                            <a
                                                href={proyecto.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 text-zinc-700 dark:text-zinc-200 transition ${linkHoverColorClass}`}
                                            >
                                                <FiExternalLink className="text-lg" /> {currentText.demo}
                                            </a>
                                        )}
                                    </div>

                                    <div className="bg-zinc-50/60 dark:bg-[#1a2332]/60 px-7 py-4 text-xs text-zinc-600 dark:text-zinc-400 font-mono tracking-wide border-t border-zinc-200/50 dark:border-zinc-800/80 flex flex-wrap gap-x-3 gap-y-1">
                                        {proyecto.tags.map((tag, tIndex) => (
                                            <span key={tIndex}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* SECCIÓN DE OTROS PROYECTOS */}
            <section className="space-y-10">
                <div className="flex flex-col items-center text-center space-y-3">
                    <div className="flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                        <VscCode className="text-emerald-500 dark:text-emerald-400" />
                        <h2>{currentText.tituloOtros}</h2>
                    </div>
                    <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-xl">
                        {currentText.subtituloOtros}
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-10 p-4">
                    {otrosProyectos.map((proyecto, index) => {
                        const hoverColorClass = getHoverColor(proyecto.titulo);
                        const linkHoverColorClass = getLinkHoverColor(proyecto.titulo);
                        const isCouleurs = proyecto.titulo === "Couleurs";

                        return (
                            <div
                                key={index}
                                className={`${cardBaseClass} ${isCouleurs
                                    ? "hover:bg-pink-50/50 dark:hover:bg-[#1f121a]/95 transition-all"
                                    : ""
                                    }`}
                                style={cardShadowStyle}
                                onMouseEnter={(e) => handleMouseEnter(e, proyecto.titulo)}
                                onMouseLeave={handleMouseLeave}
                            >
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-zinc-400/30 dark:via-zinc-500/30 to-transparent z-10" />

                                <div>
                                    <div
                                        className={`w-full h-56 sm:h-60 overflow-hidden relative border-b border-zinc-200/50 dark:border-zinc-800/80 flex items-center justify-center ${isCouleurs ? "" : "bg-zinc-900"
                                            }`}
                                        style={
                                            isCouleurs
                                                ? { background: 'linear-gradient(135deg, #c692de 0%, #f9c72a 50%, #0a5f59 100%)' }
                                                : undefined
                                        }
                                    >
                                        <img
                                            src={proyecto.imagen}
                                            alt={proyecto.titulo}
                                            className={`transition duration-500 group-hover:scale-105 ${isCouleurs
                                                ? "w-full h-full object-contain opacity-95"
                                                : "w-full h-full object-cover object-top opacity-95"
                                                }`}
                                        />
                                    </div>

                                    <div className="p-7 space-y-3">
                                        <h3 className={`text-xl font-bold text-zinc-900 dark:text-white tracking-tight transition-colors ${hoverColorClass}`}>
                                            {proyecto.titulo}
                                        </h3>
                                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                            {proyecto.descripcion[lang] || proyecto.descripcion.es}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-0">
                                    <div className="px-7 pb-6 flex items-center justify-between border-t border-zinc-200/50 dark:border-zinc-800/80 pt-5 text-sm font-medium">
                                        <a
                                            href={proyecto.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`flex items-center gap-2 text-zinc-700 dark:text-zinc-200 transition ${linkHoverColorClass}`}
                                        >
                                            <SiGithub className="text-lg" /> {currentText.codigo}
                                        </a>
                                        <a
                                            href={proyecto.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`flex items-center gap-2 text-zinc-700 dark:text-zinc-200 transition ${linkHoverColorClass}`}
                                        >
                                            <FiExternalLink className="text-lg" /> {currentText.demo}
                                        </a>
                                    </div>

                                    <div className="bg-zinc-50/60 dark:bg-[#1a2332]/60 px-7 py-4 text-xs text-zinc-600 dark:text-zinc-400 font-mono tracking-wide border-t border-zinc-200/50 dark:border-zinc-800/80 flex flex-wrap gap-x-3 gap-y-1">
                                        {proyecto.tags.map((tag, tIndex) => (
                                            <span key={tIndex}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}