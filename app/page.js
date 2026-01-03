import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionIndicator from "@/components/SectionIndicator";

export const metadata = {
  title: "Logesh T V | Full Stack GenAI Developer Portfolio",
  description: "Explore the portfolio of Logesh T V, a Full Stack GenAI Developer specializing in AI/ML, LangChain, RAG systems, Next.js, React, and Python. View projects, experience, and technical expertise.",
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      {/* Hidden H1 for SEO */}
      <h1 className="sr-only">
        Logesh T V - Full Stack GenAI Developer, AI Engineer, Machine Learning Specialist
      </h1>
      
      {/* Navigation */}
      <Navbar />

      {/* Section Scroll Indicator */}
      <SectionIndicator />

      {/* Sections */}
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
