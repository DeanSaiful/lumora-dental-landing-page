import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import Hero from "@/components/sections/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import About from "@/components/sections/About";
import Treatments from "@/components/sections/Treatments";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import ClinicGallery from "@/components/sections/ClinicGallery";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <WhyChooseUs />
        <About />
        <Treatments />
        <Team />
        <Testimonials />
        <ClinicGallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
