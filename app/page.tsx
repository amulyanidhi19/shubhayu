import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Engagements from "@/components/Engagements";
import Timeline from "@/components/Timeline";
import HowIWork from "@/components/HowIWork";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="grain relative">
        <Hero />
        <Stats />
        <About />
        <Engagements />
        <Timeline />
        <HowIWork />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
