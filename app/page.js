import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import LatestArticles from "@/components/LatestArticles";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <LatestArticles />
      </main>
      <Footer />
    </>
  );
}
