"use client";

import { useEffect, useRef, useState } from "react";

const socialLinks = [
    { name: "GitHub", url: "https://github.com/logeshtv", icon: "github" },
    { name: "LinkedIn", url: "https://linkedin.com/in/logeshtv", icon: "linkedin" },
    { name: "Twitter", url: "https://twitter.com/logeshtv", icon: "twitter" },
    { name: "Email", url: "mailto:hello@logeshtv.me", icon: "email" }
];

export default function Contact() {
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
            id="contact"
            ref={sectionRef}
            className="relative py-20 md:py-28 lg:py-32 bg-black overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 noise-overlay" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* Accent Glows */}
            <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[180px]" />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Left Side - CTA */}
                    <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <span className="font-mono text-[10px] md:text-xs tracking-[0.5em] text-accent uppercase mb-4 block">
                            / Get In Touch
                        </span>

                        <h2 className="font-display text-[clamp(2.5rem,8vw,6rem)] leading-[0.85] text-white mb-6 md:mb-8">
                            LET'S
                            <br />
                            <span className="text-accent">CONNECT</span>
                        </h2>

                        <p className="max-w-md font-body text-sm md:text-base text-white/50 leading-relaxed mb-8 md:mb-10">
                            Interested in collaborating, discussing AI innovations, or
                            exploring new opportunities? I'm always open to connecting
                            with like-minded professionals and teams.
                        </p>

                        {/* Email CTA */}
                        <div className={`mb-8 md:mb-10 transition-all duration-700 delay-200
                            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                            <span className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase mb-3 block">
                                Email me
                            </span>
                            <a
                                href="mailto:hello@logeshtv.me"
                                className="group inline-flex items-center gap-3"
                            >
                                <span className="font-display text-xl md:text-2xl lg:text-3xl text-white group-hover:text-accent transition-colors">
                                    hello@logeshtv.me
                                </span>
                                <svg
                                    className="w-5 h-5 text-accent opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
                                </svg>
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className={`transition-all duration-700 delay-300
                            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                            <span className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase mb-4 block">
                                Find me online
                            </span>
                            <div className="flex flex-wrap gap-3">
                                {socialLinks.map((link, index) => (
                                    <a
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group px-4 md:px-5 py-2.5 border border-white/10 font-heading text-[10px] 
                                            tracking-[0.15em] uppercase text-white/60 
                                            transition-all duration-300 
                                            hover:bg-white hover:text-black hover:border-white"
                                    >
                                        {link.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Contact Form */}
                    <div className={`lg:pt-8
                        transition-all duration-700 delay-200
                        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <div className="p-6 md:p-8 lg:p-10 card">
                            <h3 className="font-display text-xl md:text-2xl text-white mb-6 md:mb-8">
                                GET IN TOUCH
                            </h3>


                            <form className="space-y-5 md:space-y-6">
                                {/* Name */}
                                <div>
                                    <label className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase mb-2 block">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-transparent border-b border-white/10 py-2.5 font-body text-sm text-white 
                                            placeholder:text-white/20 focus:border-accent focus:outline-none transition-colors"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase mb-2 block">
                                        Your Email
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-transparent border-b border-white/10 py-2.5 font-body text-sm text-white 
                                            placeholder:text-white/20 focus:border-accent focus:outline-none transition-colors"
                                    />
                                </div>

                                {/* Subject */}
                                <div>
                                    <label className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase mb-2 block">
                                        Subject
                                    </label>
                                    <select
                                        className="w-full bg-transparent border-b border-white/10 py-2.5 font-body text-sm text-white/60 
                                            focus:border-accent focus:outline-none transition-colors cursor-pointer"
                                    >
                                        <option value="" className="bg-black">Select a topic</option>
                                        <option value="collaboration" className="bg-black">Collaboration</option>
                                        <option value="opportunity" className="bg-black">Career Opportunity</option>
                                        <option value="discussion" className="bg-black">Technical Discussion</option>
                                        <option value="other" className="bg-black">General Inquiry</option>
                                    </select>
                                </div>

                                {/* Message */}
                                <div>
                                    <label className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase mb-2 block">
                                        Your Message
                                    </label>
                                    <textarea
                                        rows={3}
                                        placeholder="Tell me what's on your mind..."
                                        className="w-full bg-transparent border-b border-white/10 py-2.5 font-body text-sm text-white placeholder:text-white/20 focus:border-accent focus:outline-none transition-colors resize-none"
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full mt-6 py-3.5 bg-accent text-black font-heading text-xs 
                                        tracking-[0.2em] uppercase transition-all duration-300 
                                        hover:bg-white hover:shadow-lg hover:shadow-accent/20"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
