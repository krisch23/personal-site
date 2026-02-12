"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import articles from "@/data/articles.json";

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

const latestArticles = articles.slice(0, 3);

export default function LatestArticles() {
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
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="latest-articles" id="latest-articles" ref={ref}>
            <div className="container">
                <div className="latest-articles-header fade-in">
                    <div>
                        <p className="section-label">Writing</p>
                        <h2 className="section-title">Latest Articles</h2>
                    </div>
                    <Link href="/articles" className="view-all-link" id="view-all-articles">
                        View all articles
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
                    </Link>
                </div>
                <div className="latest-articles-list stagger-children">
                    {latestArticles.map((article) => (
                        <a
                            key={article.id}
                            href={`https://the-component.com/blog/${article.slug}`}
                            target="_blank"
                            rel="noopener"
                            className="latest-article-item fade-in"
                            id={`latest-article-${article.id}`}
                        >
                            <div className="latest-article-content">
                                <span className="latest-article-date">
                                    {formatDate(article.date)}
                                </span>
                                <h3>{article.title}</h3>
                                <p>{article.excerpt}</p>
                            </div>
                            <span className="article-link">
                                Read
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
