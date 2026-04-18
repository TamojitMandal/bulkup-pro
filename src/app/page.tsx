import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProtocolSteps from "@/components/ProtocolSteps";
import FeaturesGrid from "@/components/FeaturesGrid";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <Hero />
      <div id="protocol"><ProtocolSteps /></div>
      <div id="features"><FeaturesGrid /></div>
      <Testimonials />
      <div id="pricing"><Pricing /></div>
      <FAQ />
      <Footer />
    </main>
  );
}
