"use client";

import { useEffect, useRef } from "react";
import SocialLinks from "./SocialLinks";

const techStack = [
    "Python",
    "FastAPI",
    "LangChain",
    "LangGraph",
    "OpenAI",
    "PostgreSQL",
    "Docker",
    "React",
    "Next.js",
    "Kubernetes",
];

export default function Hero() {
    const heroRef = useRef(null);
    const aboutRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.querySelectorAll(".fade-in").forEach((child) => {
                            child.classList.add("visible");
                        });
                        if (entry.target.classList.contains("fade-in")) {
                            entry.target.classList.add("visible");
                        }
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (heroRef.current) observer.observe(heroRef.current);
        if (aboutRef.current) observer.observe(aboutRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <section className="hero" id="hero" ref={heroRef}>
                <div className="container">
                    <div className="hero-content fade-in">
                        <div className="hero-badge">
                            <span className="hero-badge-dot" />
                            Available for freelance work
                        </div>
                        <h1>Krishna Chigurupati</h1>
                        <p className="hero-tagline">AI Engineer &amp; Freelancer</p>
                        <p className="hero-description">
                            Building AI-powered solutions and intelligent automation tools
                            that help businesses work smarter.
                        </p>
                        <div className="hero-actions">
                            <a
                                href="https://the-component.com"
                                target="_blank"
                                rel="noopener"
                                className="btn-primary"
                                id="cta-button"
                            >
                                Visit The Component
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </a>
                            <SocialLinks />
                        </div>
                    </div>
                </div>
            </section>

            <section className="about" id="about" ref={aboutRef}>
                <div className="container">
                    <div className="about-grid">
                        <div className="about-content fade-in">
                            <p className="section-label">About</p>
                            <h2 className="section-title">Turning complex AI into real products</h2>
                            <div className="about-text">
                                <p>
                                    I&apos;m a freelance AI engineer who helps companies integrate
                                    machine learning and large language models into their existing
                                    products. From prototype to production — I handle the full
                                    lifecycle of AI development.
                                </p>
                                <p>
                                    With experience across the AI/ML stack, I focus on building
                                    systems that are not just technically impressive but
                                    practically useful: AI agents that automate real workflows,
                                    RAG systems that actually retrieve relevant information, and
                                    APIs that serve predictions at scale.
                                </p>
                                <p>
                                    I write in-depth about AI engineering on{" "}
                                    <a
                                        href="https://the-component.com"
                                        target="_blank"
                                        rel="noopener"
                                        className="inline-link"
                                    >
                                        The Component
                                    </a>
                                    , covering everything from agent architectures to deployment
                                    patterns.
                                </p>
                            </div>
                        </div>
                        <div className="about-aside fade-in">
                            <div className="tech-stack">
                                <h3 className="tech-stack-title">Tech Stack</h3>
                                <div className="tech-tags">
                                    {techStack.map((tech) => (
                                        <span key={tech} className="tech-tag">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="about-stats">
                                <div className="stat">
                                    <span className="stat-number">4+</span>
                                    <span className="stat-label">Years Experience</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-number">20+</span>
                                    <span className="stat-label">Projects Delivered</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
