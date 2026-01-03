"use client";

import { useEffect, useState } from "react";

export default function Hero() {
    const [mounted, setMounted] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        setMounted(true);
        
        // Check if mobile on mount and on resize
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    if (!mounted) return null;

    return (
        <section
            id="hero"
            className="relative w-full h-screen min-h-[600px] max-h-[1200px] overflow-hidden bg-black text-white"
            style={{
                backgroundImage: "url('/logesh_t_v_background.png')",
                backgroundSize: 'cover',
                backgroundPosition: isMobile
                    ? '57% center'
                    : 'center right',
                backgroundRepeat: 'no-repeat'
            }}
        >
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 z-[1] ${isMobile ? 'bg-gradient-to-l from-black via-black/60 to-black/30' : 'bg-gradient-to-r from-black via-black/65 to-black/40'}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20 z-[1]" />

            {/* Noise Texture */}
            <div className="absolute inset-0 noise-overlay z-[2]" />

            {/* Accent Glow */}
            <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[180px] -translate-y-1/2 z-[1]" />

            {/* Floating Labels - Top */}
            <div className="absolute top-24 left-6 md:left-12 lg:left-16 z-20 opacity-0 animate-fade-in-down animate-delay-600">
                <span className="font-mono text-[9px] md:text-[10px] tracking-[0.4em] text-white/40 uppercase">
                    [ AI Innovation ]
                </span>
            </div>

            <div className="absolute top-24 right-6 md:right-12 lg:right-16 z-20 opacity-0 animate-fade-in-down animate-delay-700">
                <span className="font-mono text-[9px] md:text-[10px] tracking-[0.4em] text-white/40 uppercase">
                    [ Build Beyond ]
                </span>
            </div>

            {/* Main Content */}
            <div className="relative z-10 h-full flex items-center">
                <div className="w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                    {/* Title Group */}
                    <div className="relative max-w-[900px]">
                        {/* Pre-title Label */}
                        <div className="opacity-0 animate-fade-in-up animate-delay-100">
                            <span className="inline-block font-mono text-[10px] md:text-xs tracking-[0.5em] text-accent uppercase mb-4 md:mb-6">
                                Creative Developer
                            </span>
                        </div>

                        {/* Main Title */}
                        <div className="space-y-0">
                            <div className="overflow-hidden">
                                <h1 className="opacity-0 animate-fade-in-up animate-delay-200">
                                    <span className="block font-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.85] tracking-tight text-white">
                                        FULL STACK
                                    </span>
                                </h1>
                            </div>
                            <div className="overflow-hidden">
                                <h1 className="opacity-0 animate-fade-in-up animate-delay-300">
                                    <span className="block font-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.85] tracking-tight text-accent">
                                        GENAI
                                    </span>
                                </h1>
                            </div>
                            <div className="overflow-hidden">
                                <h1 className="opacity-0 animate-fade-in-up animate-delay-400">
                                    <span className="block font-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.85] tracking-tight text-white">
                                        DEVELOPER
                                    </span>
                                </h1>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mt-6 md:mt-8 max-w-sm opacity-0 animate-fade-in-up animate-delay-500">
                            <p className="font-body text-sm leading-relaxed text-white/50">
                                Building the future with AI-powered solutions.
                                Combining cutting-edge GenAI technology with
                                full-stack expertise.
                            </p>
                        </div>

                        {/* CTA Button */}
                        <div className="mt-8 md:mt-10 opacity-0 animate-fade-in-up animate-delay-600">
                            <a
                                href="#projects"
                                className="group inline-flex items-center gap-3 px-6 py-3 border border-white/20 
                                    font-heading text-[10px] tracking-[0.25em] uppercase text-white
                                    transition-all duration-500 hover:bg-white hover:text-black hover:border-white"
                            >
                                <span>View Work</span>
                                <svg
                                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Desktop Description - Positioned Right */}
                    <div className="absolute right-12 lg:right-16 bottom-1/3 max-w-xs text-right hidden xl:block opacity-0 animate-fade-in-up animate-delay-500">
                        <p className="font-body text-sm leading-relaxed text-white/50">
                            Building the future with AI-powered solutions.
                            Combining cutting-edge GenAI technology with
                            full-stack expertise.
                        </p>
                    </div>
                </div>
            </div>

            {/* Floating Tech Labels */}
            <div className="absolute top-1/3 right-12 lg:right-20 z-20 hidden xl:block opacity-0 animate-fade-in-left animate-delay-700">
                <div className="flex flex-col gap-2">
                    {['Next.js', 'React', 'Python', 'GPT'].map((tech, index) => (
                        <span
                            key={tech}
                            className="font-mono text-[9px] tracking-[0.3em] text-white/25 uppercase animate-float"
                            style={{ animationDelay: `${index * 200}ms` }}
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            {/* Scroll Indicator - Bottom left */}
            <div className="absolute bottom-8 md:bottom-12 left-6 md:left-12 lg:left-20  -translate-x-1/2 z-20 hidden md:flex items-center gap-4 opacity-0 animate-fade-in animate-delay-800">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent animate-line-grow" />
                    <span className="font-mono text-[9px] tracking-[0.3em] text-white/40 uppercase">
                        Scroll
                    </span>
                </div>
            </div>

            {/* Rotating Circular Text - Bottom Right */}
            <div className="absolute bottom-8 md:bottom-12 right-6 md:right-12 lg:right-16 z-20 opacity-0 animate-fade-in animate-delay-800">
                <div className="relative w-24 h-24 md:w-28 md:h-28">
                    {/* Rotating Text Circle */}
                    <svg
                        className="w-full h-full rotate-continuous"
                        viewBox="0 0 100 100"
                    >
                        <defs>
                            <path
                                id="circlePath"
                                d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                            />
                        </defs>
                        <text className="fill-white/50 font-mono text-[6px] uppercase tracking-[0.2em]">
                            <textPath href="#circlePath">
                                GENAI • DEVELOPER • BUILDER • INNOVATOR • CREATOR •
                            </textPath>
                        </text>
                    </svg>

                    {/* Center Arrow Button */}
                    <a
                        href="#projects"
                        className="absolute inset-0 flex items-center justify-center group"
                    >
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 flex items-center justify-center 
                            bg-black/30 backdrop-blur-sm transition-all duration-300 group-hover:border-accent group-hover:scale-110">
                            <svg
                                className="w-4 h-4 md:w-5 md:h-5 text-white transition-transform duration-300 group-hover:translate-y-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                            </svg>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    );
}
