"use client";

import { useEffect, useRef } from "react";

const services = [
    {
        title: "AI/ML Integration",
        description:
            "End-to-end machine learning integration into existing products. From model selection to production deployment.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
        ),
    },
    {
        title: "AI Agents & Automation",
        description:
            "Custom AI agents and intelligent automation tools that streamline operations and reduce manual effort.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <path d="M9 9h6v6H9z" />
                <path d="M9 1v3" />
                <path d="M15 1v3" />
                <path d="M9 20v3" />
                <path d="M15 20v3" />
                <path d="M20 9h3" />
                <path d="M20 14h3" />
                <path d="M1 9h3" />
                <path d="M1 14h3" />
            </svg>
        ),
    },
    {
        title: "Full-Stack Development",
        description:
            "Production-grade applications built with Python, FastAPI, and modern frontend frameworks. Scalable and maintainable.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        ),
    },
    {
        title: "Technical Consulting",
        description:
            "Strategic guidance on AI architecture, technology selection, and implementation roadmaps for your team.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
        ),
    },
];

export default function Services() {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.querySelectorAll(".fade-in").forEach((child) => {
                        child.classList.add("visible");
                    });
                    observer.unobserve(el);
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="services" id="services" ref={ref}>
            <div className="container">
                <div className="services-header fade-in">
                    <p className="section-label">Expertise</p>
                    <h2 className="section-title">What I Do</h2>
                    <p className="section-subtitle">
                        Helping businesses leverage AI to build smarter products and more
                        efficient workflows.
                    </p>
                </div>
                <div className="services-grid stagger-children">
                    {services.map((service, index) => (
                        <div className="service-card fade-in" key={index} id={`service-${index}`}>
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
