import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Map from "@/components/Map";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Menu />
      <Map />
      <Footer />
    </main>
  );
}
