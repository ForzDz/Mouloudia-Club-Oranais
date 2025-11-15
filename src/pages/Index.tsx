import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Stadium from "@/components/Stadium";
import Team from "@/components/Team";
import Fans from "@/components/Fans";
import RecentMatches from "@/components/RecentMatches";
import RecentVideos from "@/components/RecentVideos";
import News from "@/components/News";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Stadium />
      <Team />
      <Fans />
      <RecentMatches />
      <RecentVideos />
      <News />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
