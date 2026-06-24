import Navbar from "../components/home/Navbar";
import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import PlatformModules from "../components/home/PlatformModules";
import HowItWorks from "../components/home/HowItWorks";
import Stakeholders from "../components/home/Stakeholders";
import Manufacturers from "../components/home/Manufacturers";
import GroupBuying from "../components/home/GroupBuying";
import Investors from "../components/home/Investors";
import Newsletter from "../components/home/Newsletter";
import Footer from "../components/home/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />
      <Hero />
      <Stats />
      <PlatformModules />
      <HowItWorks />
      <Stakeholders />
      <Manufacturers />
      <GroupBuying />
      <Investors />
      <Newsletter />
      <Footer />
    </main>
  );
}