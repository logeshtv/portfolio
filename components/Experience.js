"use client";

import { useEffect, useRef, useState } from "react";

const experiences = [
    {
        title: 'GenAI Developer',
        company: 'TarkaLabs',
        period: 'September 2025 - Present',
        points: [
            'Contributing to GenAI and LLM-driven product development, integrating models such as GPT, LLaMA, and custom fine-tuned LLMs into scalable production environments.',
            'Designed and enhanced RAG-based pipelines, improving retrieval accuracy and overall system performance for enterprise-grade AI applications.',
            'Developing full-stack features across web platforms using Next.js, React, NodeJS, and PostgreSQL, ensuring high performance and seamless user interactions.',
            'Collaborating with cross-functional teams to build secure, AI-augmented workflows that automate operations and enhance productivity across clients.'
        ]
    },
    {
        title: 'Full Stack Developer',
        company: 'Rigvedit',
        period: 'May 2025 - September 2025',
        points: [
            'Worked as a lead full-stack developer for the "Boots on Ground" project, an issue-tracking and field-reporting system built for Holcim cement operations across the USA.',
            'Developed scalable backend services using NodeJS, ExpressJS, and MongoDB to handle real-time issue logging, dispatching, and monitoring.',
            'Implemented an intuitive frontend dashboard using ReactJS and Tailwind CSS, improving field-team productivity and reducing issue resolution time across all US regions.',
            'Optimized REST APIs, authentication flows, and mapping features to ensure reliable performance in large-scale industrial environments.'
        ]
    },
    {
        title: 'Full Stack Developer',
        company: 'ADRIG AI Technologies',
        period: 'November 2023 - Present',
        points: [
            'Led team tasks in Scrum and Agile frameworks, ensuring on-time project delivery while designing scalable DB schemas and deploying high-performance Azure VMs.',
            'Developed and optimized full-stack applications using Next.js, MERN stack, and Vite, enhancing SEO and cross-platform compatibility.',
            'Established GenAI solutions by integrating models like GPT, LLaMA, and Gemini with RAG pipelines through advanced prompt engineering.',
            'Deployed AI-driven functions as REST APIs, seamlessly integrating them with the front end for enhanced user experience.'
        ]
    },
    {
        title: 'Full Stack Developer',
        company: 'PeoplePerHour',
        period: 'October 2022 - November 2023',
        type: 'Freelancer',
        points: [
            'Delivered numerous web projects for diverse clients, including landing pages and complex e-commerce platforms, with excellent client satisfaction.',
            'Spearheaded the MYREKLAM project, enabling companies to post job listings and recruit talent using ReactJS, NodeJS, and Google Maps Integration.',
            'Improved end-to-end development for clients, ensuring timely delivery of high-quality web applications.'
        ]
    },
    {
        title: 'Machine Learning Engineer',
        company: 'Anyware Labs',
        period: 'June 2023 - July 2023',
        type: 'Intern',
        points: [
            'Built a Resume Job Description Analyzer utilizing OCR to extract text and perform Named Entity Recognition (NER) with high accuracy.',
            'Developed a Table Extractor From Image that efficiently extracted tabular data using OCR and image processing techniques.'
        ]
    },
    {
        title: 'MERN Stack Developer',
        company: 'Devtown',
        period: 'July 2021 - September 2021',
        type: 'Intern',
        points: [
            'Built and launched a Food Delivery web application with full CRUD operations, ordering, rating, and authentication features using the MERN stack.'
        ]
    }
];

export default function Experience() {
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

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
            id="experience"
            ref={sectionRef}
            className="relative py-20 md:py-28 lg:py-32 bg-black overflow-hidden"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 noise-overlay" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                {/* Section Header */}
                <div className={`mb-12 md:mb-16 lg:mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <span className="font-mono text-[10px] md:text-xs tracking-[0.5em] text-accent uppercase mb-3 block">
                        / Experience
                    </span>
                    <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] text-white">
                        WHERE I'VE
                        <br />
                        <span className="text-white/40">WORKED</span>
                    </h2>
                </div>

                {/* Timeline */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                    {/* Company List */}
                    <div className="lg:col-span-4">
                        <div className="lg:sticky lg:top-28 space-y-1">
                            {experiences.map((exp, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`w-full text-left p-3 md:p-4 transition-all duration-300
                                        border-l-2 hover:bg-white/5
                                        ${activeIndex === index
                                            ? 'border-accent bg-white/5'
                                            : 'border-white/10'
                                        }
                                        ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                                    style={{ transitionDelay: `${index * 80}ms` }}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className={`font-heading text-xs md:text-sm tracking-wide transition-colors ${
                                            activeIndex === index ? 'text-white' : 'text-white/50'
                                        }`}>
                                            {exp.company}
                                        </span>
                                        {exp.type && (
                                            <span className="font-mono text-[8px] md:text-[9px] text-accent uppercase tracking-wider flex-shrink-0">
                                                {exp.type}
                                            </span>
                                        )}
                                    </div>
                                    <span className="font-mono text-[9px] text-white/30 tracking-wider mt-1 block">
                                        {exp.period}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Experience Details */}
                    <div className="lg:col-span-8">
                        <div
                            className={`p-6 md:p-8 lg:p-10 card
                                transition-all duration-500
                                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                            style={{ transitionDelay: '300ms' }}
                        >
                            {/* Role Header */}
                            <div className="mb-6 md:mb-8 pb-6 md:pb-8 border-b border-white/10">
                                <div className="flex flex-wrap items-center gap-3 mb-2">
                                    <h3 className="font-display text-2xl md:text-3xl text-white">
                                        {experiences[activeIndex].title}
                                    </h3>
                                    {experiences[activeIndex].type && (
                                        <span className="px-2 py-0.5 bg-accent/10 text-accent font-mono text-[9px] uppercase tracking-wider">
                                            {experiences[activeIndex].type}
                                        </span>
                                    )}
                                </div>
                                <div className="flex flex-wrap items-center gap-3 md:gap-4">
                                    <span className="font-heading text-base md:text-lg text-accent">
                                        @ {experiences[activeIndex].company}
                                    </span>
                                    <span className="font-mono text-[10px] text-white/40">
                                        {experiences[activeIndex].period}
                                    </span>
                                </div>
                            </div>

                            {/* Responsibilities */}
                            <ul className="space-y-3 md:space-y-4">
                                {experiences[activeIndex].points.map((point, idx) => (
                                    <li
                                        key={idx}
                                        className="flex gap-3 md:gap-4 group"
                                    >
                                        <span className="flex-shrink-0 w-4 h-4 md:w-5 md:h-5 flex items-center justify-center mt-0.5">
                                            <span className="w-1.5 h-1.5 bg-accent rounded-full group-hover:scale-150 transition-transform" />
                                        </span>
                                        <span className="font-body text-sm leading-relaxed text-white/60 group-hover:text-white/80 transition-colors">
                                            {point}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* Experience Counter */}
                            <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-white/10 flex items-center justify-between">
                                <span className="font-mono text-[9px] text-white/30 tracking-wider uppercase">
                                    Experience {activeIndex + 1} of {experiences.length}
                                </span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setActiveIndex(prev => Math.max(0, prev - 1))}
                                        disabled={activeIndex === 0}
                                        className="w-9 h-9 flex items-center justify-center border border-white/10 
                                            hover:border-accent hover:text-accent transition-colors disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-white"
                                    >
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => setActiveIndex(prev => Math.min(experiences.length - 1, prev + 1))}
                                        disabled={activeIndex === experiences.length - 1}
                                        className="w-9 h-9 flex items-center justify-center border border-white/10 
                                            hover:border-accent hover:text-accent transition-colors disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-white"
                                    >
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
