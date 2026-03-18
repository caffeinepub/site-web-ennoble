import { Toaster } from "@/components/ui/sonner";
import About from "./components/About";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Location from "./components/Location";
import Navbar from "./components/Navbar";
import PriceList from "./components/PriceList";
import Services from "./components/Services";

export default function App() {
  return (
    <div className="min-h-screen bg-ivory font-sans">
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="services">
          <Services />
        </section>
        <section id="price-list">
          <PriceList />
        </section>
        <section id="gallery">
          <Gallery />
        </section>
        <section id="location">
          <Location />
        </section>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
