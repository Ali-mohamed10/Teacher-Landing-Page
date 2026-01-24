import { useEffect } from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Universities from "../components/Universities";
import TrustFeatures from "../components/TrustFeatures";
import Contact from "../components/Contact";
import WhatsAppButton from "../components/WhatsAppButton";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Teachers from "../components/Teachers";

function Home() {
  // Ensure smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen font-cairo bg-gray-50 text-gray-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Teachers />
        <Hero />
        <TrustFeatures />
        <Services />
        <Universities />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default Home;
