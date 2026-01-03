"use client";

import { useState, useEffect } from "react";

const sections = [
    { id: "hero", label: "Home" },
    { id: "projects", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" },
];

export default function SectionIndicator() {
    const [activeSection, setActiveSection] = useState("hero");
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show indicator after scrolling past hero
            setIsVisible(window.scrollY > 300);

            // Determine active section
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i].id);
                if (section) {
                    const sectionTop = section.offsetTop;
                    if (scrollPosition >= sectionTop) {
                        setActiveSection(sections[i].id);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Initial check

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div
            className={`fixed right-4 md:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-40
                hidden md:flex flex-col items-end gap-3
                transition-all duration-500
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"}`}
        >
            {/* Vertical Line Container */}
            <div className="flex flex-col items-end gap-3">
                {sections.map((section, index) => (
                    <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className="group flex items-center gap-3 cursor-pointer transition-all duration-300"
                        aria-label={`Navigate to ${section.label}`}
                    >
                        {/* Label - appears on hover and when active */}
                        <span
                            className={`font-mono text-[9px] tracking-[0.2em] uppercase
                                transition-all duration-300 whitespace-nowrap
                                ${activeSection === section.id
                                    ? "opacity-100 translate-x-0 text-white"
                                    : "opacity-0 translate-x-2 text-white/50 group-hover:opacity-100 group-hover:translate-x-0"
                                }`}
                        >
                            {section.label}
                        </span>

                        {/* Indicator Line */}
                        <div
                            className={`w-[2px] transition-all duration-300 rounded-full
                                ${activeSection === section.id
                                    ? "h-7 bg-accent"
                                    : "h-4 bg-white/20 group-hover:bg-white/40 group-hover:h-5"
                                }`}
                        />
                    </button>
                ))}
            </div>

            {/* Section Number */}
            <div className="mt-6 font-mono text-[9px] text-white/30 tracking-wider text-right">
                {String(sections.findIndex(s => s.id === activeSection) + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
            </div>
        </div>
    );
}
