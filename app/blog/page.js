"use client";

import { useState } from "react";
import Link from "next/link";

// Metadata is handled separately for client components
const metadata = {
    title: "Blog | Logesh T V - AI, GenAI & Web Development Insights",
    description: "Read articles by Logesh T V on AI/ML, GenAI, LangChain, RAG systems, Next.js, React, and modern web development. Technical tutorials and insights.",
};

const categories = ["All", "AI & ML", "Web Dev", "Tutorial", "Thoughts"];

const articles = [
    {
        id: 1,
        title: "Building Production-Ready RAG Applications with LangChain",
        excerpt: "A comprehensive guide to building retrieval-augmented generation systems that scale. Learn the patterns and practices for enterprise AI.",
        category: "AI & ML",
        date: "Jan 15, 2026",
        readTime: "12 min read",
        featured: true
    },
    {
        id: 2,
        title: "The Future of Web Development with AI Agents",
        excerpt: "How autonomous AI agents are reshaping the way we build and deploy web applications.",
        category: "AI & ML",
        date: "Jan 10, 2026",
        readTime: "8 min read",
        featured: false
    },
    {
        id: 3,
        title: "Next.js 15: Server Components Deep Dive",
        excerpt: "Understanding the new paradigm of React Server Components and how to leverage them effectively.",
        category: "Web Dev",
        date: "Jan 5, 2026",
        readTime: "10 min read",
        featured: false
    },
    {
        id: 4,
        title: "Mastering TypeScript Generics for Better APIs",
        excerpt: "Advanced patterns for creating type-safe, reusable code with TypeScript generics.",
        category: "Tutorial",
        date: "Dec 28, 2025",
        readTime: "15 min read",
        featured: false
    },
    {
        id: 5,
        title: "Vector Databases: A Practical Introduction",
        excerpt: "Getting started with vector databases for semantic search and AI applications.",
        category: "AI & ML",
        date: "Dec 20, 2025",
        readTime: "9 min read",
        featured: false
    },
    {
        id: 6,
        title: "Why I Switched from REST to GraphQL",
        excerpt: "Personal reflections on API design decisions and the trade-offs between REST and GraphQL.",
        category: "Thoughts",
        date: "Dec 15, 2025",
        readTime: "6 min read",
        featured: false
    },
    {
        id: 7,
        title: "Building Real-time Features with WebSockets",
        excerpt: "A step-by-step guide to implementing real-time functionality in modern web applications.",
        category: "Tutorial",
        date: "Dec 10, 2025",
        readTime: "11 min read",
        featured: false
    },
    {
        id: 8,
        title: "The Developer's Guide to Prompt Engineering",
        excerpt: "Practical techniques for crafting effective prompts for large language models.",
        category: "AI & ML",
        date: "Dec 5, 2025",
        readTime: "14 min read",
        featured: false
    }
];

export default function BlogPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredArticles = activeCategory === "All"
        ? articles
        : articles.filter(article => article.category === activeCategory);

    const featuredArticle = articles.find(a => a.featured);
    const regularArticles = filteredArticles.filter(a => !a.featured || activeCategory !== "All");

    return (
        <main className="min-h-screen bg-black">
            {/* Navigation */}
            <header className="fixed top-0 left-0 right-0 z-50">
                <nav className="w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <Link href="/" className="relative z-10">
                            <span className="font-display text-xl md:text-2xl tracking-wider text-white">
                                LOGESH<span className="text-accent">.</span>
                            </span>
                        </Link>

                        {/* Back Link */}
                        <Link
                            href="/#blog"
                            className="flex items-center gap-2 font-mono text-[10px] text-white/60 tracking-[0.15em] 
                                uppercase hover:text-accent transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span className="hidden sm:inline">Back to Home</span>
                        </Link>
                    </div>
                </nav>
            </header>

            {/* Hero Section */}
            <section className="relative pt-28 md:pt-36 pb-12 md:pb-16">
                <div className="w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                    {/* Section Label */}
                    <div className="flex items-center gap-4 mb-6">
                        <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase">
                            Blog
                        </span>
                        <span className="flex-1 h-px bg-white/10 max-w-[60px]" />
                    </div>

                    {/* Title */}
                    <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-wide mb-4">
                        THOUGHTS & INSIGHTS
                    </h1>
                    <p className="max-w-xl font-body text-base md:text-lg text-white/50 leading-relaxed">
                        Exploring AI, web development, and the intersection of technology and creativity.
                    </p>
                </div>
            </section>

            {/* Category Filter */}
            <section className="sticky top-16 md:top-20 z-40 bg-black/80 backdrop-blur-md border-y border-white/5">
                <div className="w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                    <div className="flex items-center gap-1 py-3 overflow-x-auto scrollbar-hide">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-2 font-mono text-[10px] tracking-[0.15em] uppercase whitespace-nowrap
                                    transition-all duration-300 ${
                                    activeCategory === category
                                        ? "text-black bg-accent"
                                        : "text-white/50 hover:text-white"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Article */}
            {activeCategory === "All" && featuredArticle && (
                <section className="py-12 md:py-16">
                    <div className="w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                        <Link href={`/blog/${featuredArticle.id}`} className="group block">
                            <article className="relative p-6 md:p-10 lg:p-12 border border-white/10 hover:border-accent/30 
                                transition-all duration-500 bg-white/[0.02]">
                                {/* Featured Badge */}
                                <div className="absolute top-4 right-4 md:top-6 md:right-6">
                                    <span className="px-3 py-1 font-mono text-[9px] tracking-[0.2em] uppercase 
                                        text-accent border border-accent/30">
                                        Featured
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="max-w-3xl">
                                    {/* Meta */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="px-2 py-1 font-mono text-[9px] tracking-wider uppercase 
                                            text-white/60 bg-white/5">
                                            {featuredArticle.category}
                                        </span>
                                        <span className="font-mono text-[10px] text-white/40">
                                            {featuredArticle.date}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h2 className="font-display text-2xl md:text-3xl lg:text-4xl text-white tracking-wide 
                                        mb-4 group-hover:text-accent transition-colors duration-300">
                                        {featuredArticle.title}
                                    </h2>

                                    {/* Excerpt */}
                                    <p className="font-body text-base text-white/50 leading-relaxed mb-6">
                                        {featuredArticle.excerpt}
                                    </p>

                                    {/* Read More */}
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-accent">
                                            Read Article
                                        </span>
                                        <svg
                                            className="w-4 h-4 text-accent transition-transform duration-300 
                                                group-hover:translate-x-2"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                                                d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                        <span className="ml-auto font-mono text-[10px] text-white/30">
                                            {featuredArticle.readTime}
                                        </span>
                                    </div>
                                </div>
                            </article>
                        </Link>
                    </div>
                </section>
            )}

            {/* Articles Grid */}
            <section className="py-8 md:py-12 pb-20 md:pb-28">
                <div className="w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12">
                    {/* Articles Count */}
                    <div className="flex items-center justify-between mb-8">
                        <span className="font-mono text-[10px] text-white/40 tracking-wider">
                            {regularArticles.length} {regularArticles.length === 1 ? "Article" : "Articles"}
                        </span>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {regularArticles.map((article, index) => (
                            <Link key={article.id} href={`/blog/${article.id}`} className="group">
                                <article className="h-full p-5 md:p-6 border border-white/5 hover:border-white/20 
                                    transition-all duration-500 bg-white/[0.01] hover:bg-white/[0.02]">
                                    {/* Meta */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="px-2 py-1 font-mono text-[8px] tracking-wider uppercase 
                                            text-white/50 bg-white/5">
                                            {article.category}
                                        </span>
                                        <span className="font-mono text-[9px] text-white/30">
                                            {article.date}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="font-heading text-base md:text-lg text-white leading-snug mb-3 
                                        group-hover:text-accent transition-colors duration-300">
                                        {article.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="font-body text-sm text-white/40 leading-relaxed mb-5 line-clamp-3">
                                        {article.excerpt}
                                    </p>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                        <span className="font-mono text-[9px] tracking-[0.1em] uppercase text-accent 
                                            group-hover:underline">
                                            Read More
                                        </span>
                                        <span className="font-mono text-[9px] text-white/30">
                                            {article.readTime}
                                        </span>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>

                    {/* Empty State */}
                    {regularArticles.length === 0 && (
                        <div className="py-20 text-center">
                            <p className="font-body text-white/40">
                                No articles found in this category.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/5">
                <div className="w-full max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-3">
                        <p className="font-mono text-[9px] text-white/30 tracking-wider">
                            © 2026 Logesh T V. All rights reserved.
                        </p>
                        <Link
                            href="/"
                            className="font-mono text-[9px] text-white/30 tracking-wider hover:text-accent transition-colors"
                        >
                            Back to Portfolio
                        </Link>
                    </div>
                </div>
            </footer>
        </main>
    );
}
