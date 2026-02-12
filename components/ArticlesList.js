"use client";

import { useEffect, useRef } from "react";
import articles from "@/data/articles.json";

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

export default function ArticlesList() {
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
        <section className="articles-page" id="articles-page" ref={ref}>
            <div className="container">
                <div className="articles-page-header fade-in">
                    <p className="section-label">Writing</p>
                    <h1 className="articles-page-title">Articles</h1>
                    <p className="section-subtitle">
                        Deep dives into AI engineering, tooling, and building production
                        systems. All articles published on{" "}
                        <a
                            href="https://the-component.com/blog"
                            target="_blank"
                            rel="noopener"
                            className="inline-link"
                        >
                            The Component
                        </a>
                        .
                    </p>
                </div>
                <div className="articles-list stagger-children">
                    {articles.map((article, index) => (
                        <a
                            key={article.id}
                            href={`https://the-component.com/blog/${article.slug}`}
                            target="_blank"
                            rel="noopener"
                            className="article-list-item fade-in"
                            id={`article-list-${article.id}`}
                        >
                            <div className="article-list-number">
                                {String(index + 1).padStart(2, "0")}
                            </div>
                            <div className="article-list-content">
                                <h2>{article.title}</h2>
                                <p>{article.excerpt}</p>
                            </div>
                            <div className="article-list-meta">
                                <span className="article-list-date">
                                    {formatDate(article.date)}
                                </span>
                                <span className="article-list-arrow">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <line x1="7" y1="17" x2="17" y2="7" />
                                        <polyline points="7 7 17 7 17 17" />
                                    </svg>
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
