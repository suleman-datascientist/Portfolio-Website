import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Performance from "@/components/Performance";
import Brands from "@/components/Brands";
import PostDesigns from "@/components/PostDesigns";
import Showreel from "@/components/Showreel";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Performance />
        <Brands />
        <PostDesigns />
        <Showreel />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
