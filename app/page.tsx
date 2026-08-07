import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCards from "./components/FeatureCards";
import About from "./components/About";
import YoutubeSection from "./components/YoutubeSection";
import Merch from "./components/Merch";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <FeatureCards />
      <About />
      <YoutubeSection />
      <Merch />
      <Footer />
    </main>
  );
}