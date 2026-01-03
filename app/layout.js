import "./globals.css";

export const metadata = {
    title: "Logesh T V | Full Stack GenAI Developer & AI Engineer",
    description: "Logesh T V - Full Stack GenAI Developer specializing in AI/ML, LangChain, RAG systems, Next.js, React, Python, and modern web technologies. Expert in building production-grade AI applications and intelligent solutions.",
    keywords: [
        "Logesh T V",
        "Logesh",
        "GenAI Developer",
        "Full Stack Developer",
        "AI Engineer",
        "Machine Learning Engineer",
        "LangChain Developer",
        "RAG Systems",
        "AI Solutions",
        "Next.js Developer",
        "React Developer",
        "Python Developer",
        "Full Stack GenAI",
        "AI/ML Engineer",
        "Chennai Developer",
        "India AI Developer"
    ].join(", "),
    authors: [{ name: "Logesh T V" }],
    creator: "Logesh T V",
    publisher: "Logesh T V",
    metadataBase: new URL("https://logeshtv.me"),
    alternates: {
        canonical: "https://logeshtv.me",
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://logeshtv.me",
        title: "Logesh T V | Full Stack GenAI Developer & AI Engineer",
        description: "Full Stack GenAI Developer specializing in AI/ML, LangChain, RAG systems, Next.js, React, and modern web technologies. Building production-grade AI applications.",
        siteName: "Logesh T V Portfolio",
        images: [
            {
                url: "/logesh_t_v_background.png",
                width: 1200,
                height: 630,
                alt: "Logesh T V - Full Stack GenAI Developer",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Logesh T V | Full Stack GenAI Developer & AI Engineer",
        description: "Full Stack GenAI Developer specializing in AI/ML, LangChain, RAG systems, Next.js, React, and modern web technologies.",
        creator: "@logeshtv",
        images: ["/logesh_t_v_background.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    verification: {
        google: "your-google-verification-code", // Add your Google Search Console verification
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className="scroll-smooth">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
                    rel="stylesheet"
                />
                {/* Structured Data for SEO */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Person",
                            name: "Logesh T V",
                            url: "https://logeshtv.me",
                            image: "https://logeshtv.me/logesh_t_v_background.png",
                            sameAs: [
                                "https://github.com/logeshtv",
                                "https://linkedin.com/in/logeshtv",
                                "https://twitter.com/logeshtv",
                            ],
                            jobTitle: "Full Stack GenAI Developer",
                            worksFor: {
                                "@type": "Organization",
                                name: "Tech Industry",
                            },
                            knowsAbout: [
                                "Artificial Intelligence",
                                "Machine Learning",
                                "GenAI",
                                "LangChain",
                                "RAG Systems",
                                "Next.js",
                                "React",
                                "Python",
                                "Full Stack Development",
                                "AI Engineering",
                            ],
                            email: "hello@logeshtv.me",
                            address: {
                                "@type": "PostalAddress",
                                addressLocality: "Chennai",
                                addressCountry: "IN",
                            },
                        }),
                    }}
                />
            </head>
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
