"use client";

import { useEffect, useRef, useState } from "react";

const blogs = [
    {
        title: "Building RAG Pipelines with LangChain and OpenAI",
        category: "Technical",
        excerpt: "A comprehensive guide to implementing Retrieval-Augmented Generation pipelines for enterprise applications. Learn how to combine vector databases with LLMs for accurate, context-aware responses.",
        date: "December 28, 2024",
        readTime: "12 min read",
        featured: true,
        tags: ["GenAI", "RAG", "LangChain"]
    },
    {
        title: "Optimizing Next.js 14 for Production",
        category: "Technical",
        excerpt: "Best practices for deploying high-performance Next.js applications. From server components to caching strategies.",
        date: "December 20, 2024",
        readTime: "8 min read",
        tags: ["Next.js", "Performance"]
    },
    {
        title: "The Future of AI in Web Development",
        category: "Blog",
        excerpt: "Exploring how generative AI is transforming the way we build and interact with web applications.",
        date: "December 15, 2024",
        readTime: "6 min read",
        tags: ["AI", "Web Dev"]
    },
    {
        title: "MongoDB vs PostgreSQL for AI Applications",
        category: "Technical",
        excerpt: "A deep dive into choosing the right database for your AI-powered applications.",
        date: "December 10, 2024",
        readTime: "10 min read",
        tags: ["Database", "AI"]
    }
];

export default function Blog() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const [activeFilter, setActiveFilter] = useState("All");

    const filters = ["All", "Technical", "Blog"];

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

    const filteredBlogs = activeFilter === "All"
        ? blogs
        : blogs.filter(blog => blog.category === activeFilter);

    return (
        <section
            id="blog"
            ref={sectionRef}
            className="relative py-20 md:py-28 lg:py-32 bg-[#0A0A0A] overflow-hidden"
        >
            {/* Background */}
            <div className="absolute inset-0 noise-overlay" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* Accent Glow */}
            <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-accent/5 rounded-full blur-[150px]" />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                {/* Section Header */}
                <div className={`mb-10 md:mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <span className="font-mono text-[10px] md:text-xs tracking-[0.5em] text-accent uppercase mb-3 block">
                        / Insights & Articles
                    </span>
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8">
                        <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] text-white">
                            BLOG &
                            <br />
                            <span className="text-white/40">WRITINGS</span>
                        </h2>

                        {/* Filter Tabs */}
                        <div className="flex gap-2">
                            {filters.map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`px-4 py-2 font-heading text-[9px] md:text-[10px] tracking-[0.2em] uppercase
                                        border transition-all duration-300
                                        ${activeFilter === filter
                                            ? 'bg-white text-black border-white'
                                            : 'bg-transparent text-white/50 border-white/10 hover:border-white/30 hover:text-white'
                                        }`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Featured Blog */}
                {filteredBlogs[0]?.featured && (
                    <div
                        className={`mb-8 md:mb-10 group cursor-pointer
                            transition-all duration-700 delay-100
                            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    >
                        <article className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 p-6 md:p-10 card group-hover:border-accent/30">
                            {/* Visual Placeholder */}
                            <div className="relative aspect-video lg:aspect-auto bg-gradient-to-br from-accent/10 via-accent/5 to-transparent overflow-hidden min-h-[200px]">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center">
                                        <span className="font-display text-6xl md:text-7xl text-accent/20">{'<AI/>'}</span>
                                    </div>
                                </div>
                                {/* Decorative Elements */}
                                <div className="absolute top-3 left-3">
                                    <span className="px-2.5 py-1 bg-accent text-black font-mono text-[9px] uppercase tracking-wider">
                                        Featured
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex flex-col justify-center py-2">
                                <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                                    <span className="font-mono text-[9px] text-accent tracking-wider uppercase">
                                        {filteredBlogs[0].category}
                                    </span>
                                    <span className="w-1 h-1 rounded-full bg-white/30" />
                                    <span className="font-mono text-[9px] text-white/40 tracking-wider">
                                        {filteredBlogs[0].date}
                                    </span>
                                </div>

                                <h3 className="font-display text-2xl md:text-3xl text-white mb-3 md:mb-4 group-hover:text-accent transition-colors">
                                    {filteredBlogs[0].title}
                                </h3>

                                <p className="font-body text-sm text-white/50 leading-relaxed mb-5 md:mb-6">
                                    {filteredBlogs[0].excerpt}
                                </p>

                                <div className="flex flex-wrap items-center justify-between gap-3 md:gap-4">
                                    <div className="flex gap-2">
                                        {filteredBlogs[0].tags.map((tag) => (
                                            <span key={tag} className="tag text-[8px]">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <span className="font-mono text-[9px] text-white/40 tracking-wider">
                                        {filteredBlogs[0].readTime}
                                    </span>
                                </div>

                                <div className="mt-6 md:mt-8">
                                    <span className="inline-flex items-center gap-2 font-heading text-[10px] tracking-[0.15em] uppercase text-white/60 group-hover:text-accent transition-colors">
                                        Read Article
                                        <svg
                                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        </article>
                    </div>
                )}

                {/* Blog List */}
                <div className="space-y-0">
                    {filteredBlogs.slice(1).map((blog, index) => (
                        <article
                            key={blog.title}
                            className={`group cursor-pointer py-5 md:py-6 border-b border-white/5
                                transition-all duration-500 hover:bg-white/[0.02]
                                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                            style={{ transitionDelay: `${(index + 2) * 100}ms` }}
                        >
                            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                                {/* Number */}
                                <span className="hidden md:block font-display text-2xl text-white/10 w-12">
                                    {String(index + 2).padStart(2, '0')}
                                </span>

                                {/* Content */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="font-mono text-[9px] text-accent tracking-wider uppercase">
                                            {blog.category}
                                        </span>
                                        <span className="font-mono text-[9px] text-white/40 tracking-wider">
                                            {blog.date}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-lg md:text-xl text-white group-hover:text-accent transition-colors">
                                        {blog.title}
                                    </h3>
                                </div>

                                {/* Tags & Read Time */}
                                <div className="flex items-center gap-4 md:gap-6">
                                    <div className="hidden lg:flex gap-2">
                                        {blog.tags.slice(0, 2).map((tag) => (
                                            <span key={tag} className="tag text-[8px]">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <span className="font-mono text-[9px] text-white/40 tracking-wider whitespace-nowrap">
                                        {blog.readTime}
                                    </span>
                                    <svg
                                        className="w-4 h-4 text-white/30 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* View All Button */}
                <div className={`mt-12 md:mt-14 text-center
                    transition-all duration-700 delay-500
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <a
                        href="/blog"
                        className="inline-flex items-center gap-3 px-6 py-3 border border-white/20 
                            font-heading text-[10px] tracking-[0.2em] uppercase text-white
                            transition-all duration-300 hover:bg-white hover:text-black hover:border-white"
                    >
                        <span>View All Articles</span>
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
