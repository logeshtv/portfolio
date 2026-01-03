"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
    {
        name: 'GenAI Solutions Platform',
        category: 'AI / Full Stack',
        description: 'Enterprise-grade platform integrating GPT, LLaMA, and Gemini models with RAG pipelines. Features advanced prompt engineering, vector databases, and real-time AI processing for business automation.',
        tags: ['GenAI', 'RAG', 'Next.js', 'Python', 'LangChain'],
        featured: true,
        year: '2024'
    },
    {
        name: 'MYREKLAM',
        category: 'Web Platform',
        description: 'Job posting and recruitment platform enabling companies to post listings and recruit talent effortlessly. Features real-time search, location-based filtering, and seamless application management.',
        tags: ['React', 'Node.js', 'MongoDB', 'Google Maps API'],
        year: '2023'
    },
    {
        name: 'Resume Job Analyzer',
        category: 'AI / ML',
        description: 'AI-powered tool using OCR and Named Entity Recognition to analyze resumes against job descriptions with high accuracy. Provides detailed matching scores and improvement suggestions.',
        tags: ['Python', 'OCR', 'NER', 'Machine Learning'],
        year: '2023'
    },
    {
        name: 'Boots on Ground',
        category: 'Enterprise',
        description: 'Issue-tracking and field-reporting system for Holcim cement operations across the USA. Real-time monitoring, dispatching, and analytics dashboard for industrial operations.',
        tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
        year: '2025'
    },
    {
        name: 'Food Delivery Platform',
        category: 'Full Stack',
        description: 'Full-featured food delivery app with ordering, rating, and authentication systems. Includes real-time order tracking, payment integration, and admin dashboard.',
        tags: ['MERN Stack', 'REST APIs', 'Tailwind CSS'],
        year: '2021'
    }
];

export default function Projects() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState(null);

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
            id="projects"
            ref={sectionRef}
            className="relative py-20 md:py-28 lg:py-32 bg-black overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 noise-overlay" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                {/* Section Header */}
                <div className={`mb-12 md:mb-16 lg:mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <span className="font-mono text-[10px] md:text-xs tracking-[0.5em] text-accent uppercase mb-3 block">
                        / Selected Work
                    </span>
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8">
                        <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] text-white">
                            FEATURED
                            <br />
                            <span className="text-white/40">PROJECTS</span>
                        </h2>
                        <p className="max-w-md font-body text-sm text-white/50 lg:pb-3">
                            A curated selection of projects showcasing my expertise in
                            full-stack development, AI integration, and building scalable
                            digital solutions.
                        </p>
                    </div>
                </div>

                {/* Featured Project */}
                <div
                    className={`mb-8 md:mb-12 group cursor-pointer
                        transition-all duration-700 delay-100
                        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <div className="relative p-6 md:p-10 lg:p-12 card overflow-hidden group-hover:border-accent/30">
                        {/* Project Image/Visual Placeholder */}
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10">
                            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6">
                                <span className="px-2.5 py-1 bg-accent text-black font-mono text-[9px] uppercase tracking-wider">
                                    Featured
                                </span>
                                <span className="font-mono text-[9px] text-white/40 tracking-wider">
                                    {projects[0].category}
                                </span>
                                <span className="font-mono text-[9px] text-white/30 tracking-wider ml-auto">
                                    {projects[0].year}
                                </span>
                            </div>

                            <h3 className="font-display text-2xl md:text-4xl lg:text-5xl text-white mb-4 md:mb-6 group-hover:text-accent transition-colors">
                                {projects[0].name}
                            </h3>

                            <p className="max-w-2xl font-body text-sm text-white/60 mb-6 md:mb-8 leading-relaxed">
                                {projects[0].description}
                            </p>

                            <div className="flex flex-wrap items-center justify-between gap-4 md:gap-6">
                                <div className="flex flex-wrap gap-2">
                                    {projects[0].tags.map((tag) => (
                                        <span key={tag} className="tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <span className="inline-flex items-center gap-2 font-heading text-[10px] tracking-[0.15em] uppercase text-white/60 group-hover:text-accent transition-colors">
                                    View Project
                                    <svg
                                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    {projects.slice(1).map((project, index) => (
                        <div
                            key={project.name}
                            className={`group cursor-pointer p-6 md:p-8 card
                                transition-all duration-500
                                hover:border-accent/30
                                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                            style={{ transitionDelay: `${(index + 2) * 100}ms` }}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <div className="flex items-center justify-between mb-4 md:mb-6">
                                <span className="font-mono text-[9px] text-accent tracking-wider uppercase">
                                    {project.category}
                                </span>
                                <span className="font-mono text-[9px] text-white/30 tracking-wider">
                                    {project.year}
                                </span>
                            </div>

                            <h3 className="font-display text-xl md:text-2xl text-white mb-3 md:mb-4 group-hover:text-accent transition-colors">
                                {project.name}
                            </h3>

                            <p className="font-body text-sm text-white/50 mb-5 md:mb-6 leading-relaxed line-clamp-3">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-5 md:mb-6">
                                {project.tags.slice(0, 3).map((tag) => (
                                    <span key={tag} className="tag text-[8px]">
                                        {tag}
                                    </span>
                                ))}
                                {project.tags.length > 3 && (
                                    <span className="tag text-[8px]">
                                        +{project.tags.length - 3}
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center gap-2 font-heading text-[10px] tracking-[0.15em] uppercase text-white/40 group-hover:text-accent transition-colors">
                                <span>View Details</span>
                                <svg
                                    className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className={`mt-12 md:mt-16 text-center
                    transition-all duration-700 delay-500
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <a
                        href="#"
                        className="inline-flex items-center gap-3 px-6 py-3 border border-white/20 
                            font-heading text-[10px] tracking-[0.2em] uppercase text-white
                            transition-all duration-300 hover:bg-white hover:text-black hover:border-white"
                    >
                        <span>View All Projects</span>
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
