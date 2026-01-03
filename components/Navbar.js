"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [pastHero, setPastHero] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            // Hide border until past hero section (assume hero is 100vh)
            setPastHero(window.scrollY > window.innerHeight - 80);
        };
        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const navLinks = [
        { name: "Work", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Blog", href: "#blog" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            <nav
                className={`w-full border-b transition-all duration-500
                    ${scrolled ? "py-3 bg-black/80 backdrop-blur-xl" : "py-5 bg-transparent"}
                    ${pastHero ? "border-white/10" : "border-transparent"}
                `}
            >
                <div className="w-full max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-8 lg:px-12">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="group flex items-center gap-2 opacity-0 animate-fade-in-down"
                    >
                        <span className="font-display text-xl md:text-2xl tracking-wider text-white">
                            LOGESH
                        </span>
                        <span className="w-2 h-2 bg-accent rounded-full group-hover:scale-150 transition-transform duration-300" />
                    </Link>

                    {/* Desktop Navigation - Centered */}
                    <div className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
                        {navLinks.map((link, index) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="relative font-heading text-[11px] tracking-[0.2em] text-white/60 
                                    uppercase transition-all duration-300 hover:text-white
                                    opacity-0 animate-fade-in-down"
                                style={{ animationDelay: `${(index + 1) * 100}ms` }}
                            >
                                <span className="link-underline">{link.name}</span>
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden lg:block opacity-0 animate-fade-in-down animate-delay-500">
                        <Link
                            href="#contact"
                            className="group inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 
                                font-heading text-[10px] tracking-[0.2em] uppercase text-white
                                transition-all duration-300 hover:bg-white hover:text-black hover:border-white"
                        >
                            <span>Let's Talk</span>
                            <svg
                                className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                            </svg>
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="relative flex flex-col items-center justify-center w-10 h-10 lg:hidden z-[60]"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        <span
                            className={`block h-[1.5px] w-5 bg-white transition-all duration-300 ${
                                isOpen ? "rotate-45 translate-y-[4px]" : ""
                            }`}
                        />
                        <span
                            className={`block h-[1.5px] w-5 bg-white mt-[5px] transition-all duration-300 ${
                                isOpen ? "-rotate-45 -translate-y-[2.5px]" : ""
                            }`}
                        />
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 bg-black z-[55] transition-all duration-500 lg:hidden ${
                    isOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                }`}
            >
                <div className="flex flex-col items-center justify-center h-full gap-6">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`font-display text-3xl md:text-4xl tracking-wider text-white/80 
                                transition-all duration-300 hover:text-accent
                                ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                            `}
                            style={{
                                transitionDelay: isOpen ? `${index * 80}ms` : "0ms"
                            }}
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <Link
                        href="#contact"
                        className={`mt-6 px-8 py-4 border border-accent font-heading text-xs 
                            tracking-[0.2em] uppercase text-accent
                            transition-all duration-300 hover:bg-accent hover:text-black
                            ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                        `}
                        style={{ transitionDelay: isOpen ? "350ms" : "0ms" }}
                        onClick={() => setIsOpen(false)}
                    >
                        Let's Talk
                    </Link>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-8 left-6 font-mono text-[10px] text-white/30 tracking-[0.3em]">
                    MENU
                </div>
                <div className="absolute bottom-8 right-6 font-mono text-[10px] text-white/30 tracking-[0.3em]">
                    2026
                </div>
            </div>
        </header>
    );
}
