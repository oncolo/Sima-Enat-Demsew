import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PracticeAreas from "./animations/PracticeAreas";
import About from "./animations/About";
import Process from "./animations/Process";
import Testimonials from "./animations/Testimonials";
import Contact from "./animations/Contact";
import Footer from "./animations/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PracticeAreas />
        <About />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
