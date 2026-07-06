import { createFileRoute } from "@tanstack/react-router";
import Hero from "../components/Hero";
import AboutUs from "../components/AboutUs";
import Services from "../components/Services";
import Outlets from "../components/Outlets";
import Products from "../components/Products";
import Testimonials from "../components/Testimonials";
import Gallery from "../components/Gallery";
import Cta from "../components/Cta";
import Footer from "../components/Footer";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <main className="w-full px-6 md:px-12 lg:px-[50px] overflow-x-hidden">
      <Hero />
      <AboutUs />
      <Outlets />
      <Services />
      <Products />
      <Cta />
      <Testimonials />
      <Gallery />
      <Footer />
    </main>
  );
}
