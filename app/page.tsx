import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import VideoSection from "@/components/VideoSection";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Reviews from "@/components/Reviews";
import FAQSection from "@/components/FAQSection";
import ClosingCtaFooter from "@/components/ClosingCtaFooter";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <VideoSection />
        <Features />
        <Reviews />
        <Pricing />
        <FAQSection />
      </main>
      <ClosingCtaFooter />
    </div>
  );
};

export default Home;
