"use client";

import { useEffect, useRef, useState } from "react";

const skillCategories = [
    {
        title: "Frontend",
        skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Vite"]
    },
    {
        title: "Backend",
        skills: ["Node.js", "Express", "Python", "REST APIs", "GraphQL"]
    },
    {
        title: "Database",
        skills: ["MongoDB", "PostgreSQL", "Redis", "Prisma"]
    },
    {
        title: "AI / ML",
        skills: ["GPT", "LLaMA", "Gemini", "RAG", "TensorFlow", "PyTorch", "LangChain"]
    },
    {
        title: "DevOps",
        skills: ["Azure", "AWS", "Docker", "Git", "CI/CD"]
    }
];

const stats = [
    { number: "3+", label: "Years Experience" },
    { number: "50+", label: "Projects Delivered" },
    { number: "20+", label: "Happy Clients" },
    { number: "15+", label: "AI Solutions Built" }
];

export default function Skills() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const [activeCategory, setActiveCategory] = useState(0);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="relative py-20 md:py-28 lg:py-32 bg-[#0A0A0A] overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 noise-overlay" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* Accent Glow */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[180px]" />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                {/* Stats Section */}
                <div className={`mb-16 md:mb-20 lg:mb-24 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <span className="font-mono text-[10px] md:text-xs tracking-[0.5em] text-accent uppercase mb-3 block">
                        / My Story
                    </span>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                        <h2 className="font-display text-[clamp(2rem,5vw,4rem)] leading-[0.95] text-white">
                            Building digital
                            <br />
                            experiences that
                            <br />
                            <span className="text-white/40">make an impact</span>
                        </h2>

                        <div className="grid grid-cols-2 gap-x-6 md:gap-x-8 gap-y-8 md:gap-y-10">
                            {stats.map((stat, index) => (
                                <div
                                    key={index}
                                    className={`border-t border-white/10 pt-4 md:pt-6
                                        transition-all duration-500
                                        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                                    style={{ transitionDelay: `${index * 100 + 200}ms` }}
                                >
                                    <span className="font-display text-[clamp(2rem,4vw,3.5rem)] text-white leading-none">
                                        {stat.number}
                                    </span>
                                    <p className="font-body text-xs md:text-sm text-white/50 mt-1 md:mt-2">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="divider mb-16 md:mb-20 lg:mb-24" />

                {/* Skills Section */}
                <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <span className="font-mono text-[10px] md:text-xs tracking-[0.5em] text-accent uppercase mb-3 block">
                        / Technical Skills
                    </span>
                    <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] leading-[0.95] text-white mb-8 md:mb-12">
                        TOOLS & TECHNOLOGIES
                    </h2>

                    {/* Category Tabs */}
                    <div className="flex flex-wrap gap-2 mb-8 md:mb-10">
                        {skillCategories.map((category, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveCategory(index)}
                                className={`px-4 md:px-5 py-2 md:py-2.5 font-heading text-[9px] md:text-[10px] tracking-[0.15em] uppercase
                                    border transition-all duration-300
                                    ${activeCategory === index
                                        ? 'bg-accent text-black border-accent'
                                        : 'bg-transparent text-white/60 border-white/10 hover:border-white/30 hover:text-white'
                                    }`}
                            >
                                {category.title}
                            </button>
                        ))}
                    </div>

                    {/* Skills Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                        {skillCategories[activeCategory].skills.map((skill, index) => (
                            <div
                                key={skill}
                                className="group p-4 md:p-5 card cursor-default
                                    transition-all duration-300
                                    hover:border-accent/30"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-heading text-xs md:text-sm text-white group-hover:text-accent transition-colors">
                                        {skill}
                                    </span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-accent/30 group-hover:bg-accent transition-colors" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* All Skills Cloud */}
                    <div className="mt-12 md:mt-16">
                        <span className="font-mono text-[9px] tracking-[0.3em] text-white/30 uppercase mb-6 block">
                            Full Stack
                        </span>
                        <div className="flex flex-wrap gap-2 md:gap-3">
                            {['Next.js', 'React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL',
                                'TypeScript', 'JavaScript', 'Python', 'TensorFlow', 'PyTorch',
                                'GPT', 'LLaMA', 'Gemini', 'RAG', 'REST APIs', 'Azure', 'Git',
                                'Tailwind CSS', 'Docker', 'Redis', 'LangChain', 'Prisma'
                            ].map((skill, index) => (
                                <span
                                    key={skill}
                                    className={`tag hover-lift
                                        transition-all duration-300
                                        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
                                    style={{ transitionDelay: `${index * 30 + 500}ms` }}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
