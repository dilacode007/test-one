import { getImagesFromDir } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import LoadingScreen from "@/components/LoadingScreen";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Packages from "@/components/Packages";
import RecentWorks from "@/components/RecentWorks";
import CustomerReviews from "@/components/CustomerReviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  // Dynamically load images from the public directory folders
  const packageImages = getImagesFromDir("packages");
  const recentImages = getImagesFromDir("recent-works");
  const reviewImages = getImagesFromDir("customer-reviews");

  return (
    <>
      {/* Intro Brand Loading Animation */}
      <LoadingScreen />

      {/* Sticky Top Header */}
      <Navbar />

      <main className="flex-1 w-full flex flex-col relative z-10">
        {/* Sections */}
        <Hero />
        <About />
        <Services />
        <Packages packageImages={packageImages} />
        <RecentWorks recentImages={recentImages} />
        <CustomerReviews reviewImages={reviewImages} />
        <Contact />
      </main>

      {/* Footer and Back to Top Trigger */}
      <Footer />
      <BackToTop />
    </>
  );
}
