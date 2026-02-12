"use client";

import { useEffect, useRef } from "react";
import articles from "@/data/articles.json";

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export default function Articles() {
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
            { threshold: 0.05 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="articles" id="articles" ref={ref}>
            <div className="container">
                <div className="articles-header fade-in">
                    <p className="section-label">Writing</p>
                    <h2 className="section-title">Recent Articles</h2>
                    <p className="section-subtitle">
                        Deep dives into AI engineering, tooling, and building production
                        systems. Published on The Component.
                    </p>
                </div>
                <div className="articles-grid stagger-children">
                    {articles.map((article) => (
                        <a
                            key={article.id}
                            href={`https://the-component.com/blog/${article.slug}`}
                            target="_blank"
                            rel="noopener"
                            className="article-card fade-in"
                            id={`article-${article.id}`}
                        >
                            <span className="article-date">{formatDate(article.date)}</span>
                            <h3>{article.title}</h3>
                            <p>{article.excerpt}</p>
                            <span className="article-link">
                                Read more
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
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
