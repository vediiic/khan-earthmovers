import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { Suspense, lazy } from "react";
const WhyChoose = lazy(() => import("./components/WhyChoose"));
const Equipment = lazy(() => import("./components/Equipment"));
const Services = lazy(() => import("./components/Services"));
const Stats = lazy(() => import("./components/Stats"));
const Gallery = lazy(() => import("./components/Gallery"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const FAQ = lazy(() => import("./components/FAQ"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));
import FloatingWhatsApp from "./FloatingWhatsApp";
import ScrollToTopButton from "./components/ScrollToTopButton";
import LoadingScreen from "./components/LoadingScreen";


function App() {
  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      <LoadingScreen />
      <Navbar />
      <Hero />
      <Suspense fallback={null}>
        <WhyChoose />
        <Equipment />
        <Services />
        <Stats />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
        <Footer />
      </Suspense>
      <FloatingWhatsApp />
      <ScrollToTopButton />
    </div>
  );
}

export default App;