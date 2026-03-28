import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Technology from "@/components/sections/Technology";
import MineralsExplored from "@/components/sections/Minerals";
import Gallery from "@/components/sections/Gallery";
import Pricing from "@/components/sections/Pricing";
import ValueProposition from "@/components/sections/ValueProposition";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-litho-cream overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      <Services />
      <Technology />
      <MineralsExplored />
      <Gallery />
      <ValueProposition />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
