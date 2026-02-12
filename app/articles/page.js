import Header from "@/components/Header";
import ArticlesList from "@/components/ArticlesList";
import Footer from "@/components/Footer";

export const metadata = {
    title: "Articles — Krishna Chigurupati",
    description:
        "Deep dives into AI engineering, LLM agents, and building production systems. Published on The Component.",
};

export default function ArticlesPage() {
    return (
        <>
            <Header />
            <main>
                <ArticlesList />
            </main>
            <Footer />
        </>
    );
}
