import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import ProblemSection from "@/components/landing/ProblemSection";
import SolutionSection from "@/components/landing/SolutionSection";
import PillarsSection from "@/components/landing/PillarsSection";
import ContrastSection from "@/components/landing/ContrastSection";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

const Index = () => (
  <main>
    <Navbar />
    <Hero />
    <ProblemSection />
    <SolutionSection />
    <PillarsSection />
    <ContrastSection />
    <FinalCTA />
    <Footer />
  </main>
);

export default Index;
